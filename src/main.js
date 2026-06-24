import './style.css';

document.querySelector('#app').innerHTML = `
  <div>
    <h2>画像アップロード</h2>
    <input type="file" accept="image/*" id="imageUpload" />
    <br/><br/>
    <h2>テキスト入力</h2>
    <textarea id="textInput" rows="5" cols="40" placeholder="テキストを入力してください"></textarea>
  </div>
`;
