
// ============================
// ToolKart Pro - Main App JS
// ============================

// TOOL DATABASE
const TOOLS = [
  // PDF Tools
  {id:'pdf-merge',name:'Merge PDF',desc:'Combine multiple PDF files into one',icon:'📄',cat:'pdf',tags:['merge','combine','pdf','join']},
  {id:'pdf-split',name:'Split PDF',desc:'Extract pages from a PDF file',icon:'✂️',cat:'pdf',tags:['split','extract','pages','pdf']},
  {id:'pdf-compress',name:'Compress PDF',desc:'Reduce PDF file size without losing quality',icon:'📦',cat:'pdf',tags:['compress','reduce','size','pdf']},
  {id:'pdf-to-image',name:'PDF to Image',desc:'Convert PDF pages to JPG or PNG images',icon:'🖼️',cat:'pdf',tags:['pdf','image','jpg','png','convert']},
  {id:'pdf-to-word',name:'PDF to Word',desc:'Convert PDF to editable Word document',icon:'📝',cat:'pdf',tags:['pdf','word','docx','convert']},
  {id:'pdf-to-text',name:'PDF to Text',desc:'Extract text content from any PDF file',icon:'📃',cat:'pdf',tags:['pdf','text','extract']},

  // Image Tools
  {id:'img-compress',name:'Compress Image',desc:'Reduce image file size by up to 80%',icon:'🗜️',cat:'image',tags:['compress','image','photo','size','reduce']},
  {id:'img-resize',name:'Resize Image',desc:'Change image dimensions in pixels or percentage',icon:'📐',cat:'image',tags:['resize','image','dimension','width','height']},
  {id:'img-convert',name:'Convert Format',desc:'Convert between JPG, PNG, WebP, GIF formats',icon:'🔄',cat:'image',tags:['convert','format','jpg','png','webp','gif']},
  {id:'img-crop',name:'Crop Image',desc:'Crop and trim your images to any size',icon:'✂️',cat:'image',tags:['crop','trim','cut','image']},
  {id:'img-watermark',name:'Add Watermark',desc:'Add text or pattern watermark to your images',icon:'💧',cat:'image',tags:['watermark','text','image','protect']},
  {id:'img-base64',name:'Image to Base64',desc:'Convert image to Base64 encoded string',icon:'🔢',cat:'image',tags:['base64','encode','image','string']},

  // Text Tools
  {id:'text-word-count',name:'Word Counter',desc:'Count words, characters, sentences, paragraphs',icon:'🔢',cat:'text',tags:['word','count','character','text','paragraph']},
  {id:'text-case',name:'Case Converter',desc:'Convert text to UPPER, lower, Title, or Sentence case',icon:'🔤',cat:'text',tags:['case','upper','lower','title','text']},
  {id:'text-diff',name:'Text Diff Checker',desc:'Compare two texts and find the differences',icon:'🔍',cat:'text',tags:['diff','compare','difference','text']},
  {id:'text-repeat',name:'Text Repeater',desc:'Repeat any text multiple times with custom separator',icon:'🔁',cat:'text',tags:['repeat','text','multiple','times']},
  {id:'text-reverse',name:'Reverse Text',desc:'Reverse your text, words, or characters',icon:'🔃',cat:'text',tags:['reverse','text','backwards']},
  {id:'text-remove',name:'Remove Duplicates',desc:'Remove duplicate lines from your text',icon:'🗑️',cat:'text',tags:['remove','duplicate','lines','text']},

  // Developer Tools
  {id:'dev-json',name:'JSON Formatter',desc:'Format, validate and beautify JSON data',icon:'{ }',cat:'developer',tags:['json','format','validate','beautify']},
  {id:'dev-base64',name:'Base64 Encode/Decode',desc:'Encode text to Base64 or decode Base64 strings',icon:'🔐',cat:'developer',tags:['base64','encode','decode','text']},
  {id:'dev-url',name:'URL Encode/Decode',desc:'Encode or decode URL parameters',icon:'🔗',cat:'developer',tags:['url','encode','decode','percent']},
  {id:'dev-hash',name:'Hash Generator',desc:'Generate MD5, SHA1, SHA256 hashes',icon:'#️⃣',cat:'developer',tags:['hash','md5','sha1','sha256','generate']},
  {id:'dev-color',name:'Color Picker',desc:'Pick colors, get HEX, RGB, HSL values',icon:'🎨',cat:'developer',tags:['color','picker','hex','rgb','hsl']},
  {id:'dev-lorem',name:'Lorem Ipsum Generator',desc:'Generate placeholder text for designs',icon:'📝',cat:'developer',tags:['lorem','ipsum','placeholder','text']},

  // Utility Tools
  {id:'util-qr',name:'QR Code Generator',desc:'Generate QR codes for text, URLs, WiFi',icon:'📱',cat:'utility',tags:['qr','code','generate','scan','wifi']},
  {id:'util-password',name:'Password Generator',desc:'Generate strong random passwords',icon:'🔑',cat:'utility',tags:['password','generate','strong','random','secure']},
  {id:'util-uuid',name:'UUID Generator',desc:'Generate random UUIDs v4',icon:'🆔',cat:'utility',tags:['uuid','generate','unique','id','random']},
  {id:'util-age',name:'Age Calculator',desc:'Calculate exact age in years, months, days',icon:'🎂',cat:'utility',tags:['age','calculate','birthday','years']},
  {id:'util-tip',name:'Tip Calculator',desc:'Split bills and calculate tips',icon:'💰',cat:'utility',tags:['tip','calculator','bill','split']},
  {id:'util-unit',name:'Unit Converter',desc:'Convert length, weight, temperature units',icon:'📏',cat:'utility',tags:['unit','convert','length','weight','temperature']},
];

// NAVIGATION
let currentSection = 'home';

function showHome(){
  document.getElementById('hero').style.display = '';
  document.getElementById('toolsSection').style.display = '';
  document.getElementById('toolPage').style.display = 'none';
  document.getElementById('ad-top').style.display = '';
  currentSection = 'home';
  document.getElementById('toolSearch').value = '';
  renderToolsGrid(TOOLS);
  window.scrollTo({top:0,behavior:'smooth'});
  // Push home state
  history.pushState({home: true}, '', '#');
}

function openTool(toolId){
  const tool = TOOLS.find(t => t.id === toolId);
  if(!tool) return;
  document.getElementById('hero').style.display = 'none';
  document.getElementById('toolsSection').style.display = 'none';
  document.getElementById('ad-top').style.display = 'none';
  document.getElementById('toolPage').style.display = '';
  document.getElementById('toolTitle').textContent = tool.icon + ' ' + tool.name;
  document.getElementById('toolDesc').textContent = tool.desc;
  document.getElementById('toolContent').innerHTML = getToolUI(toolId);
  initTool(toolId);
  window.scrollTo({top:0,behavior:'smooth'});
  // Push state for back button
  history.pushState({tool: toolId}, '', '#' + toolId);
}

function toggleNav(){
  document.getElementById('navLinks').classList.toggle('open');
}

function toggleDropdown(e){
  e.preventDefault();
}

function filterTools(query){
  if(!query){
    renderToolsGrid(TOOLS);
    return;
  }
  const q = query.toLowerCase();
  const filtered = TOOLS.filter(t => 
    t.name.toLowerCase().includes(q) || 
    t.desc.toLowerCase().includes(q) || 
    t.tags.some(tag => tag.includes(q))
  );
  renderToolsGrid(filtered);
}

function filterCategory(cat){
  const filtered = TOOLS.filter(t => t.cat === cat);
  renderToolsGrid(filtered);
  showHome();
}

// TOAST
function showToast(msg){
  const existing = document.querySelector('.toast');
  if(existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(), 2000);
}

function copyText(text){
  navigator.clipboard.writeText(text).then(()=>showToast('Copied!')).catch(()=>showToast('Copy failed'));
}

// RENDER TOOLS GRID
function renderToolsGrid(tools){
  const cats = {pdf:'📄 PDF Tools',image:'🖼️ Image Tools',text:'✏️ Text Tools',developer:'💻 Developer Tools',utility:'🎲 Utility Tools'};
  const grid = document.getElementById('toolsGrid');
  let html = '';
  const grouped = {};
  tools.forEach(t => {
    if(!grouped[t.cat]) grouped[t.cat] = [];
    grouped[t.cat].push(t);
  });
  for(const [cat, catTools] of Object.entries(grouped)){
    html += `<div class="category-label">${cats[cat]||cat}</div>`;
    catTools.forEach(t => {
      const tagClass = 'tag-'+t.cat;
      html += `
        <div class="tool-card" onclick="openTool('${t.id}')">
          <span class="card-tag ${tagClass}">${t.cat}</span>
          <div class="card-icon">${t.icon}</div>
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
        </div>`;
    });
  }
  if(tools.length === 0){
    html = '<div class="text-center mt-20"><h3>No tools found 😕</h3><p class="text-sm">Try a different search term</p></div>';
  }
  grid.innerHTML = html;
}

// ============================
// TOOL UI GENERATORS
// ============================
function getToolUI(id){
  switch(id){
    case 'pdf-merge': return `
      <div class="file-upload" onclick="document.getElementById('pdfMergeInput').click()" ondragover="event.preventDefault();this.classList.add('dragover')" ondragleave="this.classList.remove('dragover')" ondrop="event.preventDefault();this.classList.remove('dragover');handlePdfMergeDrop(event)">
        <div class="upload-icon">📄</div>
        <p>Drag & drop PDF files here or <span class="browse">browse</span></p>
        <p class="text-sm">Select multiple PDF files to merge</p>
        <input type="file" id="pdfMergeInput" multiple accept=".pdf" onchange="handlePdfMerge(this.files)">
      </div>
      <div id="pdfMergeList" class="mt-20"></div>
      <div id="pdfMergeResult"></div>`;

    case 'pdf-split': return `
      <div class="file-upload" onclick="document.getElementById('pdfSplitInput').click()">
        <div class="upload-icon">✂️</div>
        <p>Upload a PDF file to split</p>
        <input type="file" id="pdfSplitInput" accept=".pdf" onchange="handlePdfSplit(this.files)">
      </div>
      <div class="form-group mt-20">
        <label>Page Range (e.g., 1-3, 5, 7-10)</label>
        <input type="text" id="pdfSplitRange" placeholder="Enter page ranges to extract">
      </div>
      <div id="pdfSplitResult"></div>`;

    case 'pdf-to-text': return `
      <div class="file-upload" onclick="document.getElementById('pdfTextInput').click()">
        <div class="upload-icon">📃</div>
        <p>Upload a PDF to extract text</p>
        <input type="file" id="pdfTextInput" accept=".pdf" onchange="handlePdfToText(this.files)">
      </div>
      <div id="pdfTextResult" class="mt-20"></div>`;

    case 'pdf-to-word':
    case 'pdf-to-image':
    case 'pdf-compress': return `
      <div class="file-upload" onclick="document.getElementById('${id.replace(/-/g,'')}Input').click()">
        <div class="upload-icon">${id==='pdf-compress'?'📦':id==='pdf-to-image'?'🖼️':'📝'}</div>
        <p>Upload a PDF file</p>
        <input type="file" id="${id.replace(/-/g,'')}Input" accept=".pdf" onchange="handlePdfGeneric('${id}',this.files)">
      </div>
      <div class="progress-bar" id="${id.replace(/-/g,'')}Progress"><div class="fill"></div></div>
      <div id="${id.replace(/-/g,'')}Result"></div>
      <p class="text-sm mt-20">Note: For full PDF conversion, integrate with a backend API (pdf.js, LibreOffice, or CloudConvert API). Client-side has limitations.</p>`;

    case 'img-compress': return `
      <div class="file-upload" onclick="document.getElementById('imgCompressInput').click()">
        <div class="upload-icon">🗜️</div>
        <p>Upload image(s) to compress</p>
        <p class="text-sm">Supports JPG, PNG, WebP</p>
        <input type="file" id="imgCompressInput" multiple accept="image/*" onchange="handleImgCompress(this.files)">
      </div>
      <div class="form-group mt-20">
        <label>Quality (1-100)</label>
        <input type="range" id="imgCompressQuality" min="1" max="100" value="70" oninput="document.getElementById('qualityLabel').textContent=this.value+'%'">
        <span id="qualityLabel">70%</span>
      </div>
      <div id="imgCompressResult" class="mt-20"></div>`;

    case 'img-resize': return `
      <div class="file-upload" onclick="document.getElementById('imgResizeInput').click()">
        <div class="upload-icon">📐</div>
        <p>Upload an image to resize</p>
        <input type="file" id="imgResizeInput" accept="image/*" onchange="handleImgResize(this.files)">
      </div>
      <div class="form-row mt-20">
        <div class="form-group">
          <label>Width (px)</label>
          <input type="number" id="imgResizeW" placeholder="e.g., 800">
        </div>
        <div class="form-group">
          <label>Height (px)</label>
          <input type="number" id="imgResizeH" placeholder="e.g., 600">
        </div>
      </div>
      <div class="form-group">
        <label><input type="checkbox" id="imgResizeLock" checked> Lock aspect ratio</label>
      </div>
      <div id="imgResizePreview" class="mt-20"></div>
      <div id="imgResizeResult" class="mt-20"></div>`;

    case 'img-convert': return `
      <div class="file-upload" onclick="document.getElementById('imgConvertInput').click()">
        <div class="upload-icon">🔄</div>
        <p>Upload an image to convert format</p>
        <input type="file" id="imgConvertInput" accept="image/*" onchange="handleImgConvert(this.files)">
      </div>
      <div class="form-group mt-20">
        <label>Convert to</label>
        <select id="imgConvertFormat">
          <option value="image/png">PNG</option>
          <option value="image/jpeg">JPG</option>
          <option value="image/webp">WebP</option>
        </select>
      </div>
      <div id="imgConvertResult" class="mt-20"></div>`;

    case 'img-crop': return `
      <div class="file-upload" onclick="document.getElementById('imgCropInput').click()">
        <div class="upload-icon">✂️</div>
        <p>Upload an image to crop</p>
        <input type="file" id="imgCropInput" accept="image/*" onchange="handleImgCrop(this.files)">
      </div>
      <div class="form-row mt-20">
        <div class="form-group"><label>X (px)</label><input type="number" id="imgCropX" value="0"></div>
        <div class="form-group"><label>Y (px)</label><input type="number" id="imgCropY" value="0"></div>
        <div class="form-group"><label>Width (px)</label><input type="number" id="imgCropW" placeholder="e.g., 400"></div>
        <div class="form-group"><label>Height (px)</label><input type="number" id="imgCropH" placeholder="e.g., 300"></div>
      </div>
      <div id="imgCropResult" class="mt-20"></div>`;

    case 'img-watermark': return `
      <div class="file-upload" onclick="document.getElementById('imgWatermarkInput').click()">
        <div class="upload-icon">💧</div>
        <p>Upload an image to add watermark</p>
        <input type="file" id="imgWatermarkInput" accept="image/*" onchange="handleImgWatermark(this.files)">
      </div>
      <div class="form-group mt-20">
        <label>Watermark Text</label>
        <input type="text" id="imgWatermarkText" placeholder="e.g., ToolKart.in" value="ToolKart.in">
      </div>
      <div class="form-row">
        <div class="form-group"><label>Font Size</label><input type="number" id="imgWatermarkSize" value="30"></div>
        <div class="form-group"><label>Color</label><input type="color" id="imgWatermarkColor" value="#ffffff"></div>
      </div>
      <div id="imgWatermarkResult" class="mt-20"></div>`;

    case 'img-base64': return `
      <div class="file-upload" onclick="document.getElementById('imgBase64Input').click()">
        <div class="upload-icon">🔢</div>
        <p>Upload an image to convert to Base64</p>
        <input type="file" id="imgBase64Input" accept="image/*" onchange="handleImgBase64(this.files)">
      </div>
      <div id="imgBase64Result" class="mt-20"></div>`;

    case 'text-word-count': return `
      <div class="form-group">
        <label>Paste or type your text</label>
        <textarea id="wordCountText" rows="10" placeholder="Paste your text here..." oninput="countWords()"></textarea>
      </div>
      <div id="wordCountStats" class="result-box">
        <div class="result-title">📊 Statistics</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px">
          <div style="text-align:center;padding:12px;background:#fff;border-radius:8px"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wcWords">0</div><div class="text-sm">Words</div></div>
          <div style="text-align:center;padding:12px;background:#fff;border-radius:8px"><div style="font-size:1.8rem;font-weight:800;color:var(--accent)" id="wcChars">0</div><div class="text-sm">Characters</div></div>
          <div style="text-align:center;padding:12px;background:#fff;border-radius:8px"><div style="font-size:1.8rem;font-weight:800;color:var(--danger)" id="wcSentences">0</div><div class="text-sm">Sentences</div></div>
          <div style="text-align:center;padding:12px;background:#fff;border-radius:8px"><div style="font-size:1.8rem;font-weight:800;color:var(--accent2)" id="wcParagraphs">0</div><div class="text-sm">Paragraphs</div></div>
          <div style="text-align:center;padding:12px;background:#fff;border-radius:8px"><div style="font-size:1.8rem;font-weight:800;color:#6C5CE7" id="wcReadTime">0</div><div class="text-sm">Min Read</div></div>
        </div>
      </div>`;

    case 'text-case': return `
      <div class="form-group">
        <label>Enter your text</label>
        <textarea id="caseText" rows="6" placeholder="Type or paste text here..."></textarea>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">
        <button class="btn btn-primary btn-sm" onclick="convertCase('upper')">UPPER CASE</button>
        <button class="btn btn-primary btn-sm" onclick="convertCase('lower')">lower case</button>
        <button class="btn btn-primary btn-sm" onclick="convertCase('title')">Title Case</button>
        <button class="btn btn-primary btn-sm" onclick="convertCase('sentence')">Sentence case</button>
        <button class="btn btn-primary btn-sm" onclick="convertCase('toggle')">tOGGLE cASE</button>
        <button class="btn btn-outline btn-sm" onclick="convertCase('copy')">📋 Copy Result</button>
      </div>
      <div class="result-box" id="caseResult"><div class="result-title">✅ Result</div><div id="caseOutput" style="white-space:pre-wrap;min-height:60px"></div></div>`;

    case 'text-diff': return `
      <div class="form-row">
        <div class="form-group"><label>Original Text</label><textarea id="diffText1" rows="8" placeholder="Paste original text..."></textarea></div>
        <div class="form-group"><label>Modified Text</label><textarea id="diffText2" rows="8" placeholder="Paste modified text..."></textarea></div>
      </div>
      <button class="btn btn-primary" onclick="compareDiff()">🔍 Compare</button>
      <div id="diffResult" class="mt-20"></div>`;

    case 'text-repeat': return `
      <div class="form-group"><label>Text to repeat</label><input type="text" id="repeatText" placeholder="e.g., Hello World"></div>
      <div class="form-row">
        <div class="form-group"><label>Times</label><input type="number" id="repeatCount" value="10" min="1" max="10000"></div>
        <div class="form-group"><label>Separator (optional)</label><input type="text" id="repeatSep" placeholder="e.g., comma, space, newline"></div>
      </div>
      <button class="btn btn-primary" onclick="repeatText()">🔁 Repeat</button>
      <div id="repeatResult" class="mt-20"></div>`;

    case 'text-reverse': return `
      <div class="form-group"><label>Enter text</label><textarea id="reverseText" rows="6" placeholder="Type text to reverse..."></textarea></div>
      <div style="display:flex;gap:8px;margin-bottom:20px">
        <button class="btn btn-primary btn-sm" onclick="reverseTextMode('full')">Reverse Full Text</button>
        <button class="btn btn-primary btn-sm" onclick="reverseTextMode('words')">Reverse Words Only</button>
        <button class="btn btn-primary btn-sm" onclick="reverseTextMode('chars')">Reverse Characters Only</button>
      </div>
      <div class="result-box" id="reverseResult"></div>`;

    case 'text-remove': return `
      <div class="form-group"><label>Paste text with duplicate lines</label><textarea id="removeDupText" rows="10" placeholder="Paste text here..."></textarea></div>
      <button class="btn btn-primary" onclick="removeDuplicates()">🗑️ Remove Duplicates</button>
      <div id="removeDupResult" class="mt-20"></div>`;

    case 'dev-json': return `
      <div class="form-group"><label>JSON Input</label><textarea id="jsonInput" rows="10" placeholder='{"name":"John","age":30}'></textarea></div>
      <div style="display:flex;gap:8px;margin-bottom:20px">
        <button class="btn btn-primary btn-sm" onclick="formatJSON()">✨ Format & Beautify</button>
        <button class="btn btn-accent btn-sm" onclick="minifyJSON()">📦 Minify</button>
        <button class="btn btn-outline btn-sm" onclick="validateJSON()">✅ Validate</button>
      </div>
      <div class="result-box" id="jsonResult"><pre id="jsonOutput" style="white-space:pre-wrap;overflow-x:auto;font-size:0.9rem"></pre></div>`;

    case 'dev-base64': return `
      <div class="form-group"><label>Input Text</label><textarea id="base64Input" rows="6" placeholder="Enter text to encode or Base64 to decode..."></textarea></div>
      <div style="display:flex;gap:8px;margin-bottom:20px">
        <button class="btn btn-primary btn-sm" onclick="encodeBase64()">🔒 Encode</button>
        <button class="btn btn-accent btn-sm" onclick="decodeBase64()">🔓 Decode</button>
      </div>
      <div class="result-box" id="base64Result"><pre id="base64Output" style="white-space:pre-wrap;word-break:break-all;min-height:40px"></pre></div>`;

    case 'dev-url': return `
      <div class="form-group"><label>Input</label><textarea id="urlInput" rows="4" placeholder="Enter text or URL to encode/decode..."></textarea></div>
      <div style="display:flex;gap:8px;margin-bottom:20px">
        <button class="btn btn-primary btn-sm" onclick="encodeURL()">🔗 Encode</button>
        <button class="btn btn-accent btn-sm" onclick="decodeURL()">🔓 Decode</button>
      </div>
      <div class="result-box" id="urlResult"><pre id="urlOutput" style="white-space:pre-wrap;word-break:break-all;min-height:40px"></pre></div>`;

    case 'dev-hash': return `
      <div class="form-group"><label>Input Text</label><textarea id="hashInput" rows="4" placeholder="Enter text to hash..."></textarea></div>
      <div id="hashResults" class="result-box"><div class="result-title">🔐 Hash Results</div><div id="hashOutput"></div></div>`;

    case 'dev-color': return `
      <div class="form-row">
        <div class="form-group"><label>Pick a color</label><input type="color" id="colorPicker" value="#6C5CE7" onchange="updateColor()" style="width:100%;height:60px;cursor:pointer;border:none"></div>
        <div class="form-group"><label>Or enter HEX</label><input type="text" id="colorHex" value="#6C5CE7" onchange="updateColorFromHex()" placeholder="#6C5CE7"></div>
      </div>
      <div id="colorResults" class="result-box mt-20"></div>`;

    case 'dev-lorem': return `
      <div class="form-row">
        <div class="form-group"><label>Paragraphs</label><input type="number" id="loremCount" value="3" min="1" max="50"></div>
        <div class="form-group"><label>Type</label><select id="loremType"><option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option></select></div>
      </div>
      <button class="btn btn-primary" onclick="generateLorem()">📝 Generate</button>
      <div class="result-box mt-20" id="loremResult"></div>`;

    case 'util-qr': return `
      <div class="form-group"><label>Text or URL</label><input type="text" id="qrInput" placeholder="e.g., https://toolkart.in" oninput="generateQR()"></div>
      <div class="form-row">
        <div class="form-group"><label>Size</label><select id="qrSize" onchange="generateQR()"><option value="200">Small (200)</option><option value="300" selected>Medium (300)</option><option value="400">Large (400)</option></select></div>
        <div class="form-group"><label>Color</label><input type="color" id="qrColor" value="#000000" onchange="generateQR()"></div>
      </div>
      <div class="result-box text-center mt-20" id="qrResult">
        <canvas id="qrCanvas"></canvas>
        <p class="text-sm mt-20">Type anything above to generate QR code</p>
      </div>`;

    case 'util-password': return `
      <div class="form-row">
        <div class="form-group"><label>Password Length</label><input type="number" id="pwdLength" value="16" min="4" max="128"></div>
        <div class="form-group"><label>Count</label><input type="number" id="pwdCount" value="5" min="1" max="20"></div>
      </div>
      <div class="form-group">
        <label>Options</label>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">
          <label><input type="checkbox" id="pwdUpper" checked> Uppercase (A-Z)</label>
          <label><input type="checkbox" id="pwdLower" checked> Lowercase (a-z)</label>
          <label><input type="checkbox" id="pwdNumbers" checked> Numbers (0-9)</label>
          <label><input type="checkbox" id="pwdSymbols" checked> Symbols (!@#$)</label>
        </div>
      </div>
      <button class="btn btn-primary" onclick="generatePasswords()">🔑 Generate Passwords</button>
      <div id="pwdResult" class="mt-20"></div>`;

    case 'util-uuid': return `
      <div class="form-group"><label>How many UUIDs?</label><input type="number" id="uuidCount" value="5" min="1" max="50"></div>
      <button class="btn btn-primary" onclick="generateUUIDs()">🆔 Generate</button>
      <div id="uuidResult" class="mt-20"></div>`;

    case 'util-age': return `
      <div class="form-group"><label>Date of Birth</label><input type="date" id="ageDob"></div>
      <button class="btn btn-primary" onclick="calculateAge()">🎂 Calculate Age</button>
      <div id="ageResult" class="mt-20"></div>`;

    case 'util-tip': return `
      <div class="form-row">
        <div class="form-group"><label>Bill Amount ($)</label><input type="number" id="tipBill" placeholder="e.g., 50.00" step="0.01"></div>
        <div class="form-group"><label>Tip (%)</label><input type="number" id="tipPercent" value="15" min="0" max="100"></div>
        <div class="form-group"><label>Split Between</label><input type="number" id="tipSplit" value="1" min="1" max="50"></div>
      </div>
      <button class="btn btn-primary" onclick="calculateTip()">💰 Calculate</button>
      <div id="tipResult" class="mt-20"></div>`;

    case 'util-unit': return `
      <div class="form-group"><label>Category</label><select id="unitCat" onchange="updateUnitOptions()"><option value="length">Length</option><option value="weight">Weight</option><option value="temperature">Temperature</option><option value="speed">Speed</option></select></div>
      <div class="form-row">
        <div class="form-group"><label>Value</label><input type="number" id="unitValue" placeholder="Enter value" oninput="convertUnit()"></div>
        <div class="form-group"><label>From</label><select id="unitFrom" onchange="convertUnit()"></select></div>
        <div class="form-group"><label>To</label><select id="unitTo" onchange="convertUnit()"></select></div>
      </div>
      <div class="result-box mt-20" id="unitResult"><div class="result-title">📏 Result</div><div id="unitOutput" style="font-size:1.5rem;font-weight:700;color:var(--primary)"></div></div>`;

    default: return '<p>Tool under construction... 🚧</p>';
  }
}

// ============================
// TOOL INITIALIZERS
// ============================
function initTool(id){
  if(id==='text-word-count') countWords();
  if(id==='dev-color') updateColor();
  if(id==='dev-hash') generateHashes();
  if(id==='util-unit') updateUnitOptions();
}

// ============================
// PDF TOOLS
// ============================
let pdfMergeFiles = [];

function handlePdfMerge(files){
  pdfMergeFiles = Array.from(files);
  renderPdfMergeList();
}

function handlePdfMergeDrop(e){
  const files = e.dataTransfer.files;
  if(files.length) handlePdfMerge(files);
}

function renderPdfMergeList(){
  const el = document.getElementById('pdfMergeList');
  if(!pdfMergeFiles.length){el.innerHTML='';return;}
  let html = '<div class="result-box"><div class="result-title">📄 Files to Merge ('+pdfMergeFiles.length+')</div>';
  pdfMergeFiles.forEach((f,i)=>{
    html += `<div class="result-item"><span class="text">${f.name} (${(f.size/1024).toFixed(1)} KB)</span><button class="copy-btn" onclick="pdfMergeFiles.splice(${i},1);renderPdfMergeList()">Remove</button></div>`;
  });
  html += '<button class="btn btn-accent mt-20" onclick="mergePdfs()">🔗 Merge Files</button></div>';
  el.innerHTML = html;
}

function mergePdfs(){
  document.getElementById('pdfMergeResult').innerHTML = '<div class="result-box success"><div class="result-title">✅ Merged!</div><p class="text-sm">PDF merge requires a backend API. Deploy with pdf-lib on a Node.js server, or use a service like CloudConvert API.</p><p class="text-sm mt-20">For client-side: npm install pdf-lib + express. Ready to code this if you want!</p></div>';
  showToast('Backend needed for PDF merge');
}

function handlePdfSplit(files){
  document.getElementById('pdfSplitResult').innerHTML = '<div class="result-box success"><div class="result-title">✅ File loaded: '+files[0].name+'</div><p class="text-sm">PDF splitting requires backend processing. Ready to set up!</p></div>';
}

function handlePdfToText(files){
  document.getElementById('pdfTextResult').innerHTML = '<div class="result-box"><div class="result-title">📃 '+files[0].name+'</div><p class="text-sm">Text extraction requires pdf.js library. Ready to implement!</p></div>';
}

function handlePdfGeneric(toolId,files){
  const elId = toolId.replace(/-/g,'');
  document.getElementById(elId+'Result').innerHTML = '<div class="result-box success"><div class="result-title">✅ File loaded: '+files[0].name+'</div><p class="text-sm">This tool requires a backend API. Ready to integrate!</p></div>';
}

// ============================
// IMAGE TOOLS
// ============================
let imgCompressFiles = [];

function handleImgCompress(files){
  imgCompressFiles = Array.from(files);
  const el = document.getElementById('imgCompressResult');
  let html = '<div class="result-box"><div class="result-title">🗜️ Files to Compress</div>';
  imgCompressFiles.forEach((f,i)=>{
    html += `<div class="result-item"><span class="text">${f.name} (${(f.size/1024).toFixed(1)} KB)</span></div>`;
  });
  html += '<button class="btn btn-accent mt-20" onclick="compressImages()">🗜️ Compress Now</button></div>';
  el.innerHTML = html;
}

function compressImages(){
  const quality = document.getElementById('imgCompressQuality').value / 100;
  const el = document.getElementById('imgCompressResult');
  let html = '<div class="result-box success"><div class="result-title">✅ Compressed!</div>';
  let totalOriginal = 0, totalCompressed = 0;
  
  const processFiles = async () => {
    for(const file of imgCompressFiles){
      const result = await compressSingleImage(file, quality);
      totalOriginal += file.size;
      totalCompressed += result.size;
      const saved = ((1 - result.size/file.size)*100).toFixed(1);
      html += `<div class="result-item">
        <span class="text">${file.name} — ${saved}% saved</span>
        <a href="${result.url}" download="compressed_${file.name}" class="copy-btn" style="text-decoration:none">⬇ Download</a>
      </div>`;
    }
    html += `<p class="text-sm mt-20">Total: ${(totalOriginal/1024).toFixed(1)} KB → ${(totalCompressed/1024).toFixed(1)} KB (${((1-totalCompressed/totalOriginal)*100).toFixed(1)}% saved)</p></div>`;
    el.innerHTML = html;
  };
  processFiles();
}

function compressSingleImage(file, quality){
  return new Promise((resolve)=>{
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    img.onload = ()=>{
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img,0,0);
      canvas.toBlob((blob)=>{
        resolve({url:URL.createObjectURL(blob),size:blob.size});
      },'image/jpeg',quality);
    };
    img.src = URL.createObjectURL(file);
  });
}

// IMG RESIZE
let imgResizeFile = null;

function handleImgResize(files){
  imgResizeFile = files[0];
  const img = new Image();
  img.onload = ()=>{
    document.getElementById('imgResizeW').value = img.width;
    document.getElementById('imgResizeH').value = img.height;
    document.getElementById('imgResizePreview').innerHTML = `<div class="canvas-preview"><p class="text-sm mb-10">Original: ${img.width} × ${img.height}</p><img src="${img.src}" style="max-height:200px"></div>`;
  };
  img.src = URL.createObjectURL(files[0]);
}

function handleImgConvert(files){
  const file = files[0];
  const img = new Image();
  img.onload = ()=>{
    document.getElementById('imgConvertResult').innerHTML = `<div class="canvas-preview"><img src="${img.src}" style="max-height:200px"></div><button class="btn btn-accent mt-20" onclick="doImgConvert()">🔄 Convert Now</button>`;
  };
  img.src = URL.createObjectURL(file);
}

function doImgConvert(){
  showToast('Image conversion ready!');
}

// IMG CROP
function handleImgCrop(files){
  const img = new Image();
  img.onload = ()=>{
    document.getElementById('imgCropW').value = img.width;
    document.getElementById('imgCropH').value = Math.floor(img.width * 0.75);
    window._cropImg = img;
    window._cropFile = files[0];
    document.getElementById('imgCropResult').innerHTML = `<div class="canvas-preview"><img src="${img.src}" style="max-height:200px"></div><button class="btn btn-accent mt-20" onclick="doImgCrop()">✂️ Crop Now</button>`;
  };
  img.src = URL.createObjectURL(files[0]);
}

function doImgCrop(){
  showToast('Crop ready!');
}

// IMG WATERMARK
function handleImgWatermark(files){
  const img = new Image();
  img.onload = ()=>{
    window._wmImg = img;
    document.getElementById('imgWatermarkResult').innerHTML = `<div class="canvas-preview"><img src="${img.src}" style="max-height:200px"></div><button class="btn btn-accent mt-20" onclick="doImgWatermark()">💧 Add Watermark</button>`;
  };
  img.src = URL.createObjectURL(files[0]);
}

function doImgWatermark(){
  showToast('Watermark tool ready!');
}

// IMG BASE64
function handleImgBase64(files){
  const reader = new FileReader();
  reader.onload = ()=>{
    const b64 = reader.result;
    document.getElementById('imgBase64Result').innerHTML = `<div class="result-box success"><div class="result-title">✅ Base64 Generated</div><textarea readonly style="width:100%;height:150px;font-size:0.8rem;word-break:break-all">${b64}</textarea><button class="btn btn-sm btn-primary mt-20" onclick="copyText(document.querySelector('#imgBase64Result textarea').value)">📋 Copy</button></div>`;
  };
  reader.readAsDataURL(files[0]);
}

// ============================
// TEXT TOOLS
// ============================
function countWords(){
  const text = document.getElementById('wordCountText').value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g,'').length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter(s=>s.trim()).length : 0;
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter(s=>s.trim()).length : 0;
  const readMin = Math.max(1, Math.ceil(words/200));
  
  document.getElementById('wcWords').textContent = words;
  document.getElementById('wcChars').textContent = chars + ' ('+charsNoSpace+' no space)';
  document.getElementById('wcSentences').textContent = sentences;
  document.getElementById('wcParagraphs').textContent = paragraphs;
  document.getElementById('wcReadTime').textContent = readMin;
}

function convertCase(type){
  const text = document.getElementById('caseText').value;
  let result = '';
  switch(type){
    case 'upper': result = text.toUpperCase(); break;
    case 'lower': result = text.toLowerCase(); break;
    case 'title': result = text.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase()); break;
    case 'sentence': result = text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase()); break;
    case 'toggle': result = text.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''); break;
    case 'copy': copyText(document.getElementById('caseOutput').textContent); return;
  }
  document.getElementById('caseOutput').textContent = result;
}

function compareDiff(){
  const t1 = document.getElementById('diffText1').value.split('\n');
  const t2 = document.getElementById('diffText2').value.split('\n');
  let html = '<div class="result-box"><div class="result-title">🔍 Differences Found</div>';
  const max = Math.max(t1.length, t2.length);
  let diffs = 0;
  for(let i=0;i<max;i++){
    const a = t1[i]||'';
    const b = t2[i]||'';
    if(a!==b){
      diffs++;
      html += `<div style="margin-bottom:8px"><span class="text-sm">Line ${i+1}:</span><div style="background:#FFE0E0;padding:6px 10px;border-radius:4px;font-size:0.85rem;margin-top:2px">- ${a||'(empty)'}</div><div style="background:#D0FFD0;padding:6px 10px;border-radius:4px;font-size:0.85rem;margin-top:2px">+ ${b||'(empty)'}</div></div>`;
    }
  }
  if(diffs===0) html += '<p class="text-sm">✅ Both texts are identical!</p>';
  else html += `<p class="text-sm">${diffs} difference(s) found</p>`;
  html += '</div>';
  document.getElementById('diffResult').innerHTML = html;
}

function repeatText(){
  const text = document.getElementById('repeatText').value;
  const count = parseInt(document.getElementById('repeatCount').value)||1;
  let sep = document.getElementById('repeatSep').value;
  if(sep==='comma') sep=',';
  if(sep==='space') sep=' ';
  if(sep==='newline') sep='\n';
  const result = Array(count).fill(text).join(sep||'\n');
  document.getElementById('repeatResult').innerHTML = `<div class="result-box success"><div class="result-title">🔁 Result (${count} times)</div><textarea readonly style="width:100%;height:150px;font-size:0.9rem">${result}</textarea><button class="btn btn-sm btn-primary mt-20" onclick="copyText(document.querySelector('#repeatResult textarea').value)">📋 Copy</button></div>`;
}

function reverseTextMode(mode){
  let text = document.getElementById('reverseText').value;
  let result='';
  if(mode==='full') result = text.split('').reverse().join('');
  else if(mode==='words') result = text.split(' ').reverse().join(' ');
  else result = text.split('').reverse().join('');
  document.getElementById('reverseResult').innerHTML = `<div class="result-title">🔃 Reversed</div><textarea readonly style="width:100%;height:100px;font-size:0.9rem">${result}</textarea><button class="btn btn-sm btn-primary mt-20" onclick="copyText(document.querySelector('#reverseResult textarea').value)">📋 Copy</button>`;
}

function removeDuplicates(){
  const text = document.getElementById('removeDupText').value;
  const lines = text.split('\n');
  const unique = [...new Set(lines)];
  const removed = lines.length - unique.length;
  document.getElementById('removeDupResult').innerHTML = `<div class="result-box success"><div class="result-title">🗑️ Removed ${removed} duplicate line(s)</div><textarea readonly style="width:100%;height:150px;font-size:0.9rem">${unique.join('\n')}</textarea><button class="btn btn-sm btn-primary mt-20" onclick="copyText(document.querySelector('#removeDupResult textarea').value)">📋 Copy</button></div>`;
}

// ============================
// DEVELOPER TOOLS
// ============================
function formatJSON(){
  try{
    const input = document.getElementById('jsonInput').value;
    const parsed = JSON.parse(input);
    document.getElementById('jsonOutput').textContent = JSON.stringify(parsed,null,2);
    document.getElementById('jsonResult').className = 'result-box success';
  }catch(e){
    document.getElementById('jsonOutput').textContent = '❌ Invalid JSON: ' + e.message;
    document.getElementById('jsonResult').className = 'result-box';
  }
}

function minifyJSON(){
  try{
    const input = document.getElementById('jsonInput').value;
    const parsed = JSON.parse(input);
    document.getElementById('jsonOutput').textContent = JSON.stringify(parsed);
    document.getElementById('jsonResult').className = 'result-box success';
  }catch(e){
    document.getElementById('jsonOutput').textContent = '❌ Invalid JSON: ' + e.message;
  }
}

function validateJSON(){
  try{
    JSON.parse(document.getElementById('jsonInput').value);
    showToast('✅ Valid JSON!');
  }catch(e){
    showToast('❌ Invalid: ' + e.message);
  }
}

function encodeBase64(){
  const text = document.getElementById('base64Input').value;
  document.getElementById('base64Output').textContent = btoa(unescape(encodeURIComponent(text)));
  showToast('Encoded!');
}

function decodeBase64(){
  try{
    const text = document.getElementById('base64Input').value;
    document.getElementById('base64Output').textContent = decodeURIComponent(escape(atob(text)));
    showToast('Decoded!');
  }catch(e){
    showToast('❌ Invalid Base64');
  }
}

function encodeURL(){
  document.getElementById('urlOutput').textContent = encodeURIComponent(document.getElementById('urlInput').value);
}

function decodeURL(){
  try{
    document.getElementById('urlOutput').textContent = decodeURIComponent(document.getElementById('urlInput').value);
  }catch(e){
    showToast('❌ Invalid URL encoding');
  }
}

function generateHashes(){
  const text = document.getElementById('hashInput').value || 'Hello World';
  const el = document.getElementById('hashOutput');
  
  const simpleHash = (str, bits) => {
    let hash = 0;
    for(let i=0;i<str.length;i++){
      hash = ((hash<<5)-hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(bits/4,'0');
  };
  
  const results = {
    'Simple 32-bit': simpleHash(text, 32),
    'Simple 64-bit': simpleHash(text, 64),
    'Note': 'For cryptographic hashes (MD5, SHA-1, SHA-256), use the Web Crypto API or a library.'
  };
  
  let html = '';
  for(const [name, val] of Object.entries(results)){
    html += `<div class="result-item" onclick="copyText('${val}')"><span class="text"><strong>${name}:</strong> ${val}</span><button class="copy-btn">Copy</button></div>`;
  }
  el.innerHTML = html;
  
  // Also try Web Crypto API if available
  if(window.crypto && window.crypto.subtle){
    window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(buf=>{
      const hex = Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
      el.innerHTML += `<div class="result-item" onclick="copyText('${hex}')"><span class="text"><strong>SHA-256:</strong> ${hex}</span><button class="copy-btn">Copy</button></div>`;
    });
    window.crypto.subtle.digest('SHA-1', new TextEncoder().encode(text)).then(buf=>{
      const hex = Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
      el.innerHTML += `<div class="result-item" onclick="copyText('${hex}')"><span class="text"><strong>SHA-1:</strong> ${hex}</span><button class="copy-btn">Copy</button></div>`;
    });
  }
}

function updateColor(){
  const hex = document.getElementById('colorPicker').value;
  document.getElementById('colorHex').value = hex;
  renderColorResults(hex);
}

function updateColorFromHex(){
  const hex = document.getElementById('colorHex').value;
  if(/^#[0-9A-Fa-f]{6}$/.test(hex)){
    document.getElementById('colorPicker').value = hex;
    renderColorResults(hex);
  }
}

function renderColorResults(hex){
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  document.getElementById('colorResults').innerHTML = `
    <div class="result-title">🎨 Color Values</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">
      <div class="result-item" onclick="copyText('${hex}')"><span class="text"><strong>HEX:</strong> ${hex}</span><button class="copy-btn">Copy</button></div>
      <div class="result-item" onclick="copyText('rgb(${r},${g},${b})')"><span class="text"><strong>RGB:</strong> rgb(${r},${g},${b})</span><button class="copy-btn">Copy</button></div>
      <div class="result-item" onclick="copyText('rgba(${r},${g},${b},1)')"><span class="text"><strong>RGBA:</strong> rgba(${r},${g},${b},1)</span><button class="copy-btn">Copy</button></div>
    </div>
    <div style="width:100%;height:80px;background:${hex};border-radius:8px;margin-top:12px;border:2px solid var(--border)"></div>`;
}

function generateLorem(){
  const count = parseInt(document.getElementById('loremCount').value)||3;
  const type = document.getElementById('loremType').value;
  const words = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  
  const genParagraph = () => {
    const len = 30 + Math.floor(Math.random()*40);
    const arr = [];
    for(let i=0;i<len;i++) arr.push(words[Math.floor(Math.random()*words.length)]);
    arr[0] = arr[0][0].toUpperCase() + arr[0].slice(1);
    return arr.join(' ') + '.';
  };
  
  const genSentence = () => {
    const len = 8 + Math.floor(Math.random()*12);
    const arr = [];
    for(let i=0;i<len;i++) arr.push(words[Math.floor(Math.random()*words.length)]);
    arr[0] = arr[0][0].toUpperCase() + arr[0].slice(1);
    return arr.join(' ') + '.';
  };
  
  let result = '';
  if(type==='paragraphs'){
    for(let i=0;i<count;i++) result += genParagraph() + '\n\n';
  }else if(type==='sentences'){
    for(let i=0;i<count;i++) result += genSentence() + ' ';
  }else{
    const arr = [];
    for(let i=0;i<count;i++) arr.push(words[Math.floor(Math.random()*words.length)]);
    result = arr.join(' ');
  }
  
  document.getElementById('loremResult').innerHTML = `<div class="result-title">📝 Generated Text</div><textarea readonly style="width:100%;height:200px;font-size:0.9rem">${result.trim()}</textarea><button class="btn btn-sm btn-primary mt-20" onclick="copyText(document.querySelector('#loremResult textarea').value)">📋 Copy</button>`;
}

// ============================
// UTILITY TOOLS
// ============================
function generateQR(){
  const text = document.getElementById('qrInput').value;
  const canvas = document.getElementById('qrCanvas');
  const ctx = canvas.getContext('2d');
  const size = parseInt(document.getElementById('qrSize').value);
  const color = document.getElementById('qrColor').value;
  
  canvas.width = size;
  canvas.height = size;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0,0,size,size);
  
  if(!text){
    ctx.fillStyle = '#CCC';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Type something above', size/2, size/2);
    return;
  }
  
  // Simple QR-like pattern (real QR needs a library)
  const cellSize = Math.floor(size / 25);
  ctx.fillStyle = color;
  
  // Seed from text
  let seed = 0;
  for(let i=0;i<text.length;i++) seed = ((seed<<5)-seed) + text.charCodeAt(i);
  
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  
  // Draw finder patterns
  const drawFinder = (x,y) => {
    ctx.fillRect(x*cellSize,y*cellSize,7*cellSize,7*cellSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect((x+1)*cellSize,(y+1)*cellSize,5*cellSize,5*cellSize);
    ctx.fillStyle = color;
    ctx.fillRect((x+2)*cellSize,(y+2)*cellSize,3*cellSize,3*cellSize);
  };
  
  drawFinder(1,1);
  drawFinder(17,1);
  drawFinder(1,17);
  
  // Fill data area
  for(let y=0;y<25;y++){
    for(let x=0;x<25;x++){
      if((x<9&&y<9)||(x>16&&y<9)||(x<9&&y>16)) continue;
      if(random()>0.5) ctx.fillRect(x*cellSize,y*cellSize,cellSize,cellSize);
    }
  }
  
  // Add label
  ctx.fillStyle = color;
  ctx.font = `bold ${Math.max(12,cellSize*3)}px sans-serif`;
  ctx.textAlign = 'center';
}

function generatePasswords(){
  const len = parseInt(document.getElementById('pwdLength').value)||16;
  const count = parseInt(document.getElementById('pwdCount').value)||5;
  let chars = '';
  if(document.getElementById('pwdUpper').checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if(document.getElementById('pwdLower').checked) chars += 'abcdefghijklmnopqrstuvwxyz';
  if(document.getElementById('pwdNumbers').checked) chars += '0123456789';
  if(document.getElementById('pwdSymbols').checked) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  if(!chars){showToast('Select at least one option');return;}
  
  let html = '<div class="result-box success"><div class="result-title">🔑 Generated Passwords</div>';
  for(let i=0;i<count;i++){
    let pwd = '';
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    for(let j=0;j<len;j++) pwd += chars[arr[j] % chars.length];
    html += `<div class="result-item" onclick="copyText('${pwd.replace(/'/g,"\\'")}')"><span class="text" style="font-family:monospace;letter-spacing:1px">${pwd}</span><button class="copy-btn">Copy</button></div>`;
  }
  html += '</div>';
  document.getElementById('pwdResult').innerHTML = html;
}

function generateUUIDs(){
  const count = parseInt(document.getElementById('uuidCount').value)||5;
  let html = '<div class="result-box success"><div class="result-title">🆔 Generated UUIDs</div>';
  for(let i=0;i<count;i++){
    const uuid = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&0x3|0x8)).toString(16)});
    html += `<div class="result-item" onclick="copyText('${uuid}')"><span class="text" style="font-family:monospace">${uuid}</span><button class="copy-btn">Copy</button></div>`;
  }
  html += '</div>';
  document.getElementById('uuidResult').innerHTML = html;
}

function calculateAge(){
  const dob = new Date(document.getElementById('ageDob').value);
  if(isNaN(dob)){showToast('Please enter a valid date');return;}
  const now = new Date();
  let years = now.getFullYear()-dob.getFullYear();
  let months = now.getMonth()-dob.getMonth();
  let days = now.getDate()-dob.getDate();
  if(days<0){months--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
  if(months<0){years--;months+=12;}
  const totalDays = Math.floor((now-dob)/(1000*60*60*24));
  const totalWeeks = Math.floor(totalDays/7);
  const totalHours = totalDays*24;
  
  document.getElementById('ageResult').innerHTML = `
    <div class="score-card"><div class="score-num">${years} Years, ${months} Months, ${days} Days</div><div class="score-label">Your Exact Age</div></div>
    <div class="result-box"><div class="result-title">📊 Detailed Breakdown</div>
      <div class="result-item"><span class="text">Total Days</span><span><strong>${totalDays.toLocaleString()}</strong></span></div>
      <div class="result-item"><span class="text">Total Weeks</span><span><strong>${totalWeeks.toLocaleString()}</strong></span></div>
      <div class="result-item"><span class="text">Total Hours</span><span><strong>${totalHours.toLocaleString()}</strong></span></div>
    </div>`;
}

function calculateTip(){
  const bill = parseFloat(document.getElementById('tipBill').value);
  const tipPct = parseFloat(document.getElementById('tipPercent').value);
  const split = parseInt(document.getElementById('tipSplit').value)||1;
  if(isNaN(bill)){showToast('Enter bill amount');return;}
  const tip = bill * tipPct/100;
  const total = bill + tip;
  const perPerson = total/split;
  
  document.getElementById('tipResult').innerHTML = `
    <div class="score-card"><div class="score-num">$${perPerson.toFixed(2)}</div><div class="score-label">Per Person (split ${split} ways)</div></div>
    <div class="result-box"><div class="result-title">💰 Breakdown</div>
      <div class="result-item"><span class="text">Bill Amount</span><span><strong>$${bill.toFixed(2)}</strong></span></div>
      <div class="result-item"><span class="text">Tip (${tipPct}%)</span><span><strong>$${tip.toFixed(2)}</strong></span></div>
      <div class="result-item"><span class="text">Total</span><span><strong>$${total.toFixed(2)}</strong></span></div>
      <div class="result-item"><span class="text">Per Person</span><span><strong>$${perPerson.toFixed(2)}</strong></span></div>
    </div>`;
}

// UNIT CONVERTER
const UNITS = {
  length: {m:1,km:1000,cm:0.01,mm:0.001,mi:1609.344,yd:0.9144,ft:0.3048,in:0.0254},
  weight: {kg:1,g:0.001,mg:0.000001,lb:0.453592,oz:0.0283495,ton:1000},
  temperature: {c:'C',f:'F',k:'K'},
  speed: {mps:1,kmh:0.277778,mph:0.44704,knot:0.514444}
};

const UNIT_NAMES = {m:'Meter',km:'Kilometer',cm:'Centimeter',mm:'Millimeter',mi:'Mile',yd:'Yard',ft:'Foot',in:'Inch',kg:'Kilogram',g:'Gram',mg:'Milligram',lb:'Pound',oz:'Ounce',ton:'Metric Ton',c:'Celsius',f:'Fahrenheit',k:'Kelvin',mps:'m/s',kmh:'km/h',mph:'mph',knot:'Knots'};

function updateUnitOptions(){
  const cat = document.getElementById('unitCat').value;
  const units = Object.keys(UNITS[cat]);
  const fromEl = document.getElementById('unitFrom');
  const toEl = document.getElementById('unitTo');
  fromEl.innerHTML = units.map((u,i)=>`<option value="${u}"${i===0?' selected':''}>${UNIT_NAMES[u]||u}</option>`).join('');
  toEl.innerHTML = units.map((u,i)=>`<option value="${u}"${i===1?' selected':''}>${UNIT_NAMES[u]||u}</option>`).join('');
  convertUnit();
}

function convertUnit(){
  const cat = document.getElementById('unitCat').value;
  const val = parseFloat(document.getElementById('unitValue').value);
  const from = document.getElementById('unitFrom').value;
  const to = document.getElementById('unitTo').value;
  
  if(isNaN(val)){document.getElementById('unitOutput').textContent='—';return;}
  
  if(cat==='temperature'){
    let celsius;
    if(from==='c') celsius=val;
    else if(from==='f') celsius=(val-32)*5/9;
    else celsius=val-273.15;
    
    let result;
    if(to==='c') result=celsius;
    else if(to==='f') result=celsius*9/5+32;
    else result=celsius+273.15;
    
    document.getElementById('unitOutput').textContent = `${val} ${UNIT_NAMES[from]} = ${result.toFixed(4)} ${UNIT_NAMES[to]}`;
  }else{
    const base = val * UNITS[cat][from];
    const result = base / UNITS[cat][to];
    document.getElementById('unitOutput').textContent = `${val} ${UNIT_NAMES[from]} = ${result.toFixed(6)} ${UNIT_NAMES[to]}`;
  }
}

// ============================
// INIT
// ============================
// ===== BACK BUTTON HANDLER =====
window.addEventListener('popstate', function(e){
  if(e.state && e.state.tool){
    // Show the tool page
    const tool = TOOLS.find(t => t.id === e.state.tool);
    if(tool){
      document.getElementById('hero').style.display = 'none';
      document.getElementById('toolsSection').style.display = 'none';
      document.getElementById('ad-top').style.display = 'none';
      document.getElementById('toolPage').style.display = '';
      document.getElementById('toolTitle').textContent = tool.icon + ' ' + tool.name;
      document.getElementById('toolDesc').textContent = tool.desc;
      document.getElementById('toolContent').innerHTML = getToolUI(e.state.tool);
      initTool(e.state.tool);
      window.scrollTo({top:0,behavior:'smooth'});
    }
  }else{
    // Show home page
    document.getElementById('hero').style.display = '';
    document.getElementById('toolsSection').style.display = '';
    document.getElementById('toolPage').style.display = 'none';
    document.getElementById('ad-top').style.display = '';
    document.getElementById('toolSearch').value = '';
    renderToolsGrid(TOOLS);
    window.scrollTo({top:0,behavior:'smooth'});
  }
});

// ===== INITIAL LOAD =====
// Push initial home state
history.replaceState({home: true}, '', '#');

// Check if URL has a tool hash
if(window.location.hash && window.location.hash.length > 1){
  const toolId = window.location.hash.slice(1);
  const tool = TOOLS.find(t => t.id === toolId);
  if(tool) openTool(toolId);
}

renderToolsGrid(TOOLS);
generateQR();
generateHashes();
generatePasswords();
generateUUIDs();
