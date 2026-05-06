// ゲームの状態
const CONTINUE = null; // まだ決着がついていない
const WIN_PLAYER_1 = 1; // 〇の勝ち
const WIN_PLAYER_2 = -1; // ✕の勝ち
const DRAW_GAME = 0; // 引き分け

const cells = [ // 今のゲーム盤の状態を表す。0なら空、1なら〇、-1なら×が入っている
    [0,0,0],
    [0,0,0],
    [0,0,0],
];
let turn = 1; // 今のターンを表す。1なら〇のターン、-1なら×のターン
let result = CONTINUE; // 勝敗の結果を表す。このJSの一番上で定義している、勝敗の定数を代入している

// セルをクリックしたときのイベントを登録
for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
        const cell = document.querySelector(`#cell_${row}_${col}`);
        cell.addEventListener("click", () => {
            if (result !== CONTINUE) {
                window.location.reload(true); // 決着がついた後にクリックしたらリロード
            }
            putMark(row, col); // ○か×を置く
            turn = turn * -1; //ターン交代
            check(); // ゲームの状態を確認
        });
    }
}

// 盤面をクリックしたときに○か×を置く関数
function putMark(row, col) {
    const cell = document.querySelector(`#cell_${row}_${col}`);
    if (turn === 1) {  // 〇のターンだったら
        cell.textContent = " 〇 ";  // 画面のクリックされたマス目の部分に、〇というテキストを表示する
        cell.classList.add("o");  // CSSで、〇を表示するときの色の設定がoというクラスに書いてある。これを参照して表示するようにという意味
        cells[row][col] = 1;  // cellsの値を書き換える
    } else {  // ×のターンだったら
        cell.textContent = " ✕ ";
        cell.classList.add("x");
        cells[row][col] = -1;
    }
}

// ゲームの状態を確認
function check() {

}

// 勝敗を判定する処理
function judge(_cells) {

}