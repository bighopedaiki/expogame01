// --- 1. カードデータの定義 ---
const cardData = [
    {
        id: 1,
        name: "インフラ整備計画",
        budget: -500,
        popularity: 80,
        foreign_eval: 30,
        economic_impact: 150
    },
    {
        id: 2,
        name: "国際交流イベント",
        budget: -50,
        popularity: 40,
        foreign_eval: 95,
        economic_impact: 0
    },
    {
        id: 3,
        name: "税制優遇措置（ハイテク産業向け）",
        budget: 0, // 予算は変わらないが、税収減を考慮するならマイナス
        popularity: 20,
        foreign_eval: 50,
        economic_impact: 300
    },
    {
        id: 4,
        name: "地方創生ファンド",
        budget: -120,
        popularity: 90,
        foreign_eval: 10,
        economic_impact: 80
    }
];

// 選択されたカードのIDを保持する配列
let selectedCards = []; 

// HTMLの要素を取得
const cardContainer = document.getElementById('card-container');
const totalStatsElement = document.getElementById('total-stats');


// --- 2. カードの描画 ---
function renderCards() {
    cardContainer.innerHTML = ''; // コンテナを空にする
    
    cardData.forEach(card => {
        // 新しい div 要素（カード本体）を作成
        const cardElement = document.createElement('div');
        
        // クラスとIDを設定
        cardElement.classList.add('card');
        cardElement.dataset.cardId = card.id; // データ属性にIDを保存
        
        // 選択されているカードなら 'selected' クラスを付ける
        if (selectedCards.includes(card.id)) {
            cardElement.classList.add('selected');
        }

        // カードの内容（HTML）を作成
        cardElement.innerHTML = `
            <h3>${card.name}</h3>
            <p>予算: **${card.budget}**</p>
            <p>国民からの評価: **${card.popularity}**</p>
            <p>海外からの評価: **${card.foreign_eval}**</p>
            <p>経済効果: **${card.economic_impact}**</p>
        `;

        // クリックイベントを設定
        cardElement.addEventListener('click', () => {
            toggleCardSelection(card.id);
        });

        // コンテナに追加
        cardContainer.appendChild(cardElement);
    });
}


// --- 3. カードの選択・解除ロジック ---
function toggleCardSelection(cardId) {
    const index = selectedCards.indexOf(cardId);
    
    if (index > -1) {
        // 既に選択されていた場合: 配列からIDを削除（解除）
        selectedCards.splice(index, 1); 
    } else {
        // 選択されていなかった場合: 配列にIDを追加（選択）
        selectedCards.push(cardId);
    }
    
    // 画面を再描画して、選択状態を更新
    renderCards();
    // 合計値を再計算して表示
    calculateAndRenderTotalStats(); 
}


// --- 4. 合計値の計算と表示ロジック ---
function calculateAndRenderTotalStats() {
    
    // 選択されたカードオブジェクトだけをフィルタリングして取得
    const selectedCardObjects = cardData.filter(card => selectedCards.includes(card.id));

    // カードが選択されていない場合
    if (selectedCardObjects.length === 0) {
        totalStatsElement.innerHTML = `
            <h2>選択中の合計ステータス</h2>
            <p>カードを選択してください。</p>
        `;
        return;
    }
    
    // 【最も重要な計算部分】
    // reduce関数を使って、選択された全てのカードのステータスを合計
    const totalStats = selectedCardObjects.reduce((total, card) => {
        total.budget += card.budget;
        total.popularity += card.popularity;
        total.foreign_eval += card.foreign_eval;
        total.economic_impact += card.economic_impact;
        return total;
    }, { budget: 0, popularity: 0, foreign_eval: 0, economic_impact: 0 }); // 初期値

    // 合計値をHTMLに表示
    totalStatsElement.innerHTML = `
        <h2>選択中の合計ステータス</h2>
        <p>合計予算: <strong>${totalStats.budget}</strong></p>
        <p>合計国民からの評価: <strong>${totalStats.popularity}</strong></p>
        <p>合計海外からの評価: <strong>${totalStats.foreign_eval}</strong></p>
        <p>合計経済効果: <strong>${totalStats.economic_impact}</strong></p>
        <p>（選択中のカード数: ${selectedCardObjects.length}枚）</p>
    `;
}


// ページが読み込まれたら、最初のカードを描画し、合計値を表示する
renderCards();
calculateAndRenderTotalStats();