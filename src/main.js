import './style.css';

// サンプルペア
const pairs = [
  { question: 'サンプル質問1', answer: 'サンプル回答1' },
  { question: 'サンプル質問2', answer: 'サンプル回答2' },
  { question: 'サンプル質問3', answer: 'サンプル回答3' },
];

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
    <br/><br/>
    <h2>テキスト入力</h2>
    <textarea id="textInput" rows="5" cols="40" placeholder="テキストを入力してください"></textarea>
    <br/><br/>
    <h2>質問・回答ペア一覧</h2>
    <ul id="pairsList"></ul>
  </div>
`;

// 削除ボタンの処理（イベント委譲）
document.getElementById('pairsList').addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = parseInt(e.target.getAttribute('data-index'), 10);
    pairs.splice(index, 1);
    renderPairs();
  }
});

// 初期表示
renderPairs();
