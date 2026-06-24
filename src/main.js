import './style.css';

const pairs = [];

function renderPairs() {
  const list = document.getElementById('pairsList');
  if (!list) return;
  list.innerHTML = pairs.map((pair, index) => `
    <li>
      <div><strong>Q:</strong> ${pair.question}</div>
      <div><strong>A:</strong> ${pair.answer}</div>
      <button data-index="${index}" class="delete-btn">削除</button>
    </li>
  `).join('');
}

document.querySelector('#app').innerHTML = `
  <div>
    <h2>画像アップロード</h2>
    <input type="file" accept="image/*" id="imageUpload" />
    <div id="imagePreview">
      <span id="noImageText">画像が選択されていません</span>
    </div>
    <br/><br/>
    <h2>テキスト入力</h2>
    <textarea id="textInput" rows="5" cols="40" placeholder="テキストを入力してください"></textarea>
    <br/><br/>
    <div>
      <input type="text" id="questionInput" placeholder="質問を入力、またはテキストエリアからセット" />
      <button id="setQuestionBtn">質問にセット</button>
    </div>
    <br/>
    <div>
      <input type="text" id="answerInput" placeholder="回答を入力、またはテキストエリアからセット" />
      <button id="setAnswerBtn">回答にセット</button>
    </div>
    <br/>
    <div>
      <button id="addPairBtn">ペア追加</button>
    </div>
    <br/>
    <h2>質問・回答ペア一覧</h2>
    <ul id="pairsList"></ul>
  </div>
`;

// Image preview functionality
document.getElementById('imageUpload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    const preview = document.getElementById('imagePreview');
    if (preview) {
      preview.innerHTML = `<img src="${event.target.result}" alt="プレビュー" style="max-width: 100%; max-height: 300px;">`;
    }
  };
  reader.readAsDataURL(file);
});

// Event delegation for delete buttons
document.getElementById('pairsList').addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = parseInt(e.target.getAttribute('data-index'), 10);
    pairs.splice(index, 1);
    renderPairs();
  }
});

// Set question from textarea selection
document.getElementById('setQuestionBtn').addEventListener('click', () => {
  const textarea = document.getElementById('textInput');
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selectedText = textarea.value.substring(start, end);
  if (selectedText.trim()) {
    document.getElementById('questionInput').value = selectedText;
  } else {
    alert('テキストを選択してください');
  }
});

// Set answer from textarea selection
document.getElementById('setAnswerBtn').addEventListener('click', () => {
  const textarea = document.getElementById('textInput');
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selectedText = textarea.value.substring(start, end);
  if (selectedText.trim()) {
    document.getElementById('answerInput').value = selectedText;
  } else {
    alert('テキストを選択してください');
  }
});

// Add pair
document.getElementById('addPairBtn').addEventListener('click', () => {
  const question = document.getElementById('questionInput').value.trim();
  const answer = document.getElementById('answerInput').value.trim();
  if (!question || !answer) {
    alert('質問と回答の両方を入力してください');
    return;
  }
  pairs.push({ question, answer });
  document.getElementById('questionInput').value = '';
  document.getElementById('answerInput').value = '';
  renderPairs();
});

// Initial render
renderPairs();
