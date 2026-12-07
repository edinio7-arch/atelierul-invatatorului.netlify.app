(() => {
  const xmlDeclaration = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const word = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const relsNamespace = "http://schemas.openxmlformats.org/package/2006/relationships";
  const documentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.";
  const encoder = new TextEncoder();
  const escape = value => String(value).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"")
    .replace(/[&<>"']/g,char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[char]);

  function paragraph(text,{bold=false,size=22,before=0,after=70}={}) {
    const lines = String(text).split("\n").map(line => '<w:t xml:space="preserve">' + escape(line) + '</w:t>');
    return `<w:p><w:pPr><w:spacing w:before="${before}" w:after="${after}"/></w:pPr><w:r><w:rPr>${bold?"<w:b/>":""}<w:sz w:val="${size}"/></w:rPr>${lines.join("<w:br/>")}</w:r></w:p>`;
  }
  function wordTable(table) {
    const rows = [...table.rows];
    if (!rows.length) return "";
    const count = rows[0].cells.length;
    const available = 15438;
    const weights = count > 6 ? [2,0.65,0.8,...Array(count - 3).fill(2.4)] : Array(count).fill(1);
    const total = weights.reduce((sum,value) => sum + value,0);
    const widths = weights.map(weight => Math.floor(weight * available / total));
    const border = ["top","left","bottom","right","insideH","insideV"].map(edge =>
      `<w:${edge} w:val="single" w:sz="6" w:color="B7C7D8"/>`).join("");
    const grid = widths.map(width => `<w:gridCol w:w="${width}"/>`).join("");
    return `<w:tbl><w:tblPr><w:tblW w:w="${available}" w:type="dxa"/><w:tblBorders>${border}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${grid}</w:tblGrid>` +
      rows.map((row,index) => {
        const heading = index === 0;
        const cells = [...row.cells].map((cell,i) =>
          `<w:tc><w:tcPr><w:tcW w:w="${widths[i]}" w:type="dxa"/>${heading?'<w:shd w:fill="E8F4FF"/>':""}</w:tcPr>${paragraph(cell.textContent,{bold:heading,size:19,after:35})}</w:tc>`).join("");
        return `<w:tr>${heading?"<w:trPr><w:tblHeader/></w:trPr>":""}${cells}</w:tr>`;
      }).join("") + "</w:tbl>";
  }
  function makeFiles(article) {
    const body = [...article.children].map(element => {
      if (element.tagName === "H2") return paragraph(element.textContent,{bold:true,size:37,after:180});
      if (element.tagName === "H3") return paragraph(element.textContent,{bold:true,size:27,before:180,after:70});
      const table = element.querySelector("table");
      return table ? wordTable(table) : paragraph(element.textContent);
    }).join("");
    return {
      "[Content_Types].xml":xmlDeclaration + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="' + documentType + 'document.main+xml"/></Types>',
      "_rels/.rels":xmlDeclaration + '<Relationships xmlns="' + relsNamespace + '"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
      "word/document.xml":xmlDeclaration + '<w:document xmlns:w="' + word + '"><w:body>' + body + '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="700" w:right="700" w:bottom="700" w:left="700" w:header="350" w:footer="350" w:gutter="0"/></w:sectPr></w:body></w:document>'
    };
  }
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  function binary(size,items) {
    const bytes = new Uint8Array(size);
    const v = new DataView(bytes.buffer);
    for (const [position,value,word] of items) {
      if (word) v.setUint16(position,value,true);
      else v.setUint32(position,value,true);
    }
    return bytes;
  }
  function zip(files) {
    const localParts=[],directory=[];
    let offset=0,centralSize=0;
    for (const [name,text] of Object.entries(files)) {
      const file=encoder.encode(name);
      const data=encoder.encode(text);
      const crc=crc32(data);
      const local=binary(30,[[0,0x04034b50],[4,20,true],[12,33,true],[14,crc],[18,data.length],[22,data.length],[26,file.length,true]]);
      const central=binary(46,[[0,0x02014b50],[4,20,true],[6,20,true],[14,33,true],[16,crc],[20,data.length],[24,data.length],[28,file.length,true],[42,offset]]);
      localParts.push(local,file,data);
      directory.push(central,file);
      offset+=local.length+file.length+data.length;
      centralSize+=central.length+file.length;
    }
    const count=directory.length/2;
    const end=binary(22,[[0,0x06054b50],[8,count,true],[10,count,true],[12,centralSize],[16,offset]]);
    return new Blob([...localParts,...directory,end],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
  }
  window.downloadLessonProject = (article,topic) => {
    const url = URL.createObjectURL(zip(makeFiles(article)));
    const link = document.createElement("a");
    const filename = topic.normalize("NFC").replace(/[<>:"/\\|?*\x00-\x1F]/g," ").trim().slice(0,100);
    link.href=url;
    link.download="Proiect didactic - " + (filename || "Lecție") + ".docx";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url),2000);
  };
})();
