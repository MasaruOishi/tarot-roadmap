// @ts-nocheck
import { useState } from 'react';

const PHASES = [
  {
    id: 0,
    label: 'Phase 1',
    title: '仕込み期',
    days: '1〜14日',
    sub: '基盤をすべて作る。1円も稼がなくていい。',
    color: '#3B6D11',
    bg: 'rgba(59,109,17,0.08)',
    days_data: [
      {
        range: 'Day 1',
        title: '全体把握・アカウントを作る日',
        time: '約2時間',
        sections: [
          {
            label: '午前：環境整備',
            tasks: [
              {
                text: 'このロードマップを印刷 or スクショして手元に置く。毎日のチェックリストとして使う',
                tags: [],
              },
              {
                text: 'Ko-fiアカウント開設（ko-fi.com）',
                detail:
                  "名前：「[あなたの名前] Tarot」\nプロフィール：「I'm a Japanese tarot reader offering calm, honest readings grounded in Eastern wisdom. Based in Japan.」をそのままコピーしてOK",
                tags: ['30分'],
              },
              {
                text: 'Substackアカウント開設（substack.com）',
                detail:
                  'ニュースレター名を決める。例：「Still Water Tarot」「Ma — Japanese Tarot Letters」',
                tags: ['20分'],
              },
              {
                text: 'Stripeアカウント開設（stripe.com）',
                detail:
                  'Ko-fiの支払い受取に必要。本人確認書類を先に用意しておく',
                tags: ['20分'],
              },
            ],
          },
          {
            label: '午後：学習',
            tasks: [
              {
                text: 'DMMのAI基礎講座を1本視聴。今日は「プロンプトとは何か」の部分だけでOK',
                tags: [],
              },
            ],
          },
        ],
        note: '今日のゴール：Ko-fi・Substack・Stripeの3アカウントが存在している状態。完璧じゃなくていい。',
      },
      {
        range: 'Day 2',
        title: 'Claudeと初めて本気で話す日',
        time: '約2時間',
        sections: [
          {
            label: '実作業',
            tasks: [
              {
                text: 'Claude.ai（有料版）に課金する',
                detail:
                  '無料版は回数制限あり。プロンプト練習には有料版が必須。月約$20。',
                tags: ['Claude', '必須'],
              },
              {
                text: 'Claudeに英語プロフィール文を3パターン作らせる',
                detail:
                  '入力例：「私は日本人タロットリーダーです。海外向けにPDF鑑定書を販売したいです。英語プロフィール文を3パターン作ってください。ターゲットは欧米の25〜40代女性、スピリチュアルに関心がある人です。」',
                tags: ['AI作業'],
              },
              {
                text: '3パターンを比較し、しっくりくるものをKo-fiとSubstackに貼り付ける',
                tags: [],
              },
            ],
          },
        ],
        note: '今日の気づき：AIに「なんとなく」ではなく「具体的に」頼むほど結果が良くなる。この感覚が今後すべての自動化の基礎。',
      },
      {
        range: 'Day 3〜4',
        title: 'PDF鑑定商品を作る（最重要）',
        time: '各2〜3時間',
        sections: [
          {
            label: 'Day 3：内容をAIで作る',
            tasks: [
              {
                text: 'Claudeに鑑定書プロンプトテンプレートを作らせる',
                detail:
                  '入力例：「3カードタロットリーディング用のPDF鑑定書プロンプトを作ってください。5ステップ構造（ミラー→受容→カード解説→アクションステップ→和ギフト）で。購入者の名前・質問・3枚のカードを変数として受け取る形式で。」',
                tags: ['AI作業'],
              },
              {
                text: 'テスト：自分の名前と架空の質問・カード3枚でプロンプトを実際に動かして鑑定文が生成されるか確認する',
                tags: [],
              },
              {
                text: '完成したプロンプトをNotion or メモ帳に保存する（これが製造ラインになる）',
                tags: ['Notion'],
              },
            ],
          },
          {
            label: 'Day 4：PDFデザインを作る',
            tasks: [
              {
                text: 'Canvaで無料アカウント作成（canva.com）',
                detail:
                  '「タロット鑑定書」テンプレートを検索 → A4縦 → 和風・ニュートラルトーンのものを選ぶ',
                tags: ['Canva'],
              },
              {
                text: 'テンプレートに枠を作る',
                detail:
                  '①依頼者名・日付\n②質問内容\n③カード3枚の解説欄（各3〜4段落）\n④アクションステップ欄\n⑤Wa Gift欄（漢字＋英文）',
                tags: [],
              },
              {
                text: 'Claudeで生成した鑑定文をCanvaに流し込んでPDFエクスポート → 見た目確認',
                tags: [],
              },
            ],
          },
        ],
        note: 'Day 3〜4でできた「プロンプト＋Canvaテンプレート」のセットが製造ライン。これが完成すれば注文ごとに15〜20分で商品を作れる。',
      },
      {
        range: 'Day 5〜6',
        title: 'Ko-fiショップに商品を出品する',
        time: '各1〜2時間',
        sections: [
          {
            label: '出品作業',
            tasks: [
              {
                text: 'Commissions（受注商品）を作成',
                detail:
                  '商品名：「3-Card Tarot Reading — PDF Delivery within 48hrs」\n価格：$15〜$20（最初は低めに設定して実績を作る）\n説明文：Claudeに「この商品の英語説明文を書いて」と頼む',
                tags: ['AI作業'],
              },
              {
                text: '購入フォームの質問項目を設定',
                detail:
                  'Your name / Your question / Date of birth (optional) / Any specific area of focus?',
                tags: [],
              },
              {
                text: 'Shopにサンプルリーディングを無料 or $3で出品',
                detail:
                  '試し読みの入口商品として。Claudeで架空の質問で鑑定文を作ってPDFにする',
                tags: [],
              },
              { text: '自分でテスト購入して購入フローを体験する', tags: [] },
            ],
          },
        ],
        note: 'Day 6終了時点の状態：Ko-fiに商品が2つ存在している。これで「売れる状態」は完成。',
      },
      {
        range: 'Day 7',
        title: '休む・振り返る・整える日',
        time: '30分だけ',
        sections: [
          {
            label: '振り返り',
            tasks: [
              {
                text: '今週できたこと・詰まったことをメモにまとめる（5分でOK）',
                tags: [],
              },
              {
                text: 'DMMの学習を少し進める。「プロンプトエンジニアリングの基礎」を1コマ',
                tags: [],
              },
            ],
          },
        ],
        note: '週1の振り返りは必ず入れる。走り続けると燃え尽きる。7日ごとに立ち止まることが90日完走の秘訣。',
      },
      {
        range: 'Day 8〜10',
        title: 'SNS開設・最初の3本を作る',
        time: '各1〜2時間',
        sections: [
          {
            label: 'Day 8：Instagram開設',
            tasks: [
              {
                text: '英語専用のInstagramアカウントを作成（既存と別アカウント）',
                detail:
                  'Bio：「Japanese Tarot Reader 🌿 Calm readings grounded in Eastern wisdom ✦ PDF readings → link below」',
                tags: [],
              },
              {
                text: 'プロフィール写真：和のイメージ（タロットカードと手、和蝋燭、畳など）',
                tags: [],
              },
            ],
          },
          {
            label: 'Day 9〜10：最初の投稿とSubstack',
            tasks: [
              {
                text: 'Claudeに1ヶ月分のInstagram投稿文を一括生成させる',
                detail:
                  '「Instagram用の自己紹介投稿を3パターン。日本人タロットリーダーとして海外向け。200字以内。ハッシュタグ10個も含めて。」',
                tags: ['AI作業'],
              },
              {
                text: 'Substackニュースレター第1号をClaudeで下書きさせる',
                detail:
                  '「Substackニュースレターの第1号を書いてください。テーマ：なぜ日本人がタロットを読むのか。400語英語。読者への自己紹介を含む。」→ 自分の言葉で少し調整して投稿',
                tags: ['AI下書き'],
              },
            ],
          },
        ],
        note: 'SNS投稿の鉄則：最初はうまく作ろうとしなくていい。「存在させること」が先。クオリティより継続が100倍重要。',
      },
      {
        range: 'Day 11〜14',
        title: 'Zapier自動化の第一歩（重要スキル）',
        time: '各1〜2時間 ＊詰まっても諦めない',
        sections: [
          {
            label: '自動化入門',
            tasks: [
              {
                text: 'Zapierに無料アカウント作成（zapier.com）',
                tags: ['Zapier'],
              },
              {
                text: '最初のZapを作る：「Ko-fiで注文が入る → Gmailで自動メール通知が届く」',
                detail: 'これだけ。シンプルに始める。',
                tags: ['自動化'],
              },
              {
                text: '詰まったら：Claudeに「Zapierでこういうことをしたい。どう設定すればいいですか？」と聞く',
                tags: ['AIに聞く'],
              },
            ],
          },
        ],
        note: 'Day 11〜14は「雰囲気をつかむ」だけでOK。完全に動かなくても次に進む。自動化はPhase 2以降で深める。',
      },
    ],
    milestone: {
      title: 'Phase 1 完了チェック（14日目）',
      items: [
        'Ko-fiに商品が2つある',
        'Substackのニュースレター1本が公開されている',
        'Instagramに投稿が3本ある',
        'Claudeで鑑定文を1本生成できた',
        'Zapierの存在を理解した',
      ],
      note: '売上：$0でOK。基盤が存在していることがすべて。',
    },
  },
  {
    id: 1,
    label: 'Phase 2',
    title: '発信期',
    days: '15〜45日',
    sub: '週3本ペースのリズムを作る。フォロワー100人・Substack読者50人が目標。',
    color: '#185FA5',
    bg: 'rgba(12,68,124,0.07)',
    days_data: [
      {
        range: 'Day 15〜21',
        title: 'SNS週次ルーティンを確立する',
        time: '1日あたり30〜45分',
        sections: [
          {
            label: '週次ルーティン',
            tasks: [
              {
                text: '月曜：1ヶ月分のコンテンツをAIで一括生成',
                detail:
                  'Claude指示：「タロット系Instagramの投稿を12本作ってください。テーマ：各カードの意味、Wa Gift紹介、週次エネルギーメッセージ。英語200字以内、ハッシュタグ付き。」',
                tags: ['AI作業'],
              },
              {
                text: 'Bufferに無料登録（buffer.com）して投稿をスケジュール配信設定',
                detail: '月曜に設定すれば、その週の投稿は自動配信される',
                tags: ['Buffer', '自動化'],
              },
              {
                text: '水曜：Substack Notesを1本投稿',
                detail:
                  "「Pick a Card」形式：3枚のカード画像を並べて「Choose the card you're drawn to — I'll share its message below 👇」",
                tags: [],
              },
              {
                text: '金曜：週次振り返りメモ（5分）',
                detail: '数字より「どんな内容に反応が来たか」を見る',
                tags: [],
              },
            ],
          },
        ],
        note: 'この週に覚えるAIスキル：「役割設定（あなたは〇〇です）」を使ったプロンプト。Claudeに「あなたはSNSマーケターです」と設定すると投稿文の質が上がる体験をする。',
      },
      {
        range: 'Day 22〜35',
        title: 'Substackを育てる・相互紹介を始める',
        time: '1日あたり30分',
        sections: [
          {
            label: '発信の深化',
            tasks: [
              {
                text: '月次ニュースレターを発行（月1本）',
                detail:
                  'テーマ例：「June Energy — What the Cards See This Month」\n12星座の短いメッセージ＋月のタロットカード。Claudeに下書きを作らせて自分の言葉を少し加える。所要時間：AI生成15分＋手直し15分＝30分',
                tags: ['AI下書き'],
              },
              {
                text: 'Substackのおすすめ機能（Recommendations）を使う',
                detail:
                  'スピリチュアル系・wellness系の英語Substack作者を5人探して「おすすめ」に追加。相互紹介のきっかけになる',
                tags: [],
              },
              {
                text: 'Substack Notesを毎日1〜2行投稿',
                detail:
                  "「Today's card: The Hermit. A reminder that stillness is not emptiness.」のような1文でOK",
                tags: [],
              },
            ],
          },
        ],
        note: 'この期間に覚えるAIスキル：「出力形式の指定」。「箇条書きで」「200字で」など出力の形を指定するスキル。Bufferへのコピペが楽になる。',
      },
      {
        range: 'Day 36〜45',
        title: 'Zapier自動化を本格稼働させる',
        time: '集中3日間で設定する',
        sections: [
          {
            label: '3つのZapを繋ぐ',
            tasks: [
              {
                text: 'Zap 1：Ko-fi注文 → Gmailで購入者情報が届く',
                detail: 'これができれば注文通知を手動確認しなくてよくなる',
                tags: ['Zapier', '自動化'],
              },
              {
                text: 'Zap 2：購入者情報 → Claudeでリーディング文を自動生成',
                detail:
                  'ZapierのWebhooks機能でClaude APIを呼び出す。詰まったらClaudeに設定方法を聞く',
                tags: ['AI自動化'],
              },
              {
                text: 'Zap 3：生成された鑑定文 → Gmailで購入者に自動送信',
                detail:
                  'この3つのZapが繋がれば「注文来る→鑑定文生成→自動送信」の全自動ラインが完成',
                tags: ['全自動'],
              },
            ],
          },
        ],
        note: 'この自動化が完成すると：注文が来た時のあなたの作業はゼロになる。寝ている間に鑑定書が送られる状態。Zapierの無料プランで月100タスクまで動く。',
      },
    ],
    milestone: {
      title: 'Phase 2 完了チェック（45日目）',
      items: [
        'Instagram投稿が20本以上ある',
        'Substackのニュースレターが2本公開されている',
        'Ko-fi注文→自動メール通知 が動いている',
        'Bufferで投稿のスケジュール配信ができている',
        'SNSフォロワー合計50〜100人',
      ],
      note: '売上：まだ$0でOK。ただし「注文が来たら対応できる状態」になっている。',
    },
  },
  {
    id: 2,
    label: 'Phase 3',
    title: '収益化期',
    days: '46〜75日',
    sub: '最初の外貨を作る。月$50〜$150。数字より「最初の1件」が最重要。',
    color: '#639922',
    bg: 'rgba(99,153,34,0.08)',
    days_data: [
      {
        range: 'Day 46〜55',
        title: '有料転換と最初の売上を作る',
        time: '1日あたり30分',
        sections: [
          {
            label: '収益化スタート',
            tasks: [
              {
                text: 'Substack有料プランを有効にする（月$5〜$8設定）',
                detail:
                  '無料読者に向けて「有料転換のお知らせ」を投稿。Claudeで文章を作る',
                tags: ['AI作業'],
              },
              {
                text: 'Ko-fiのMonthly Membership（月額サポーター）を開始',
                detail:
                  '月$5〜8で「毎月の星座別タロットメッセージPDF」を特典にする',
                tags: [],
              },
              {
                text: 'SNSに「今週限定：初回鑑定$10」の投稿を1本出す',
                detail:
                  'プロモーション投稿文もClaudeで作る。「限定感」と「Ko-fiリンク」を必ず入れる',
                tags: ['AI作業'],
              },
            ],
          },
        ],
        note: '最初の1件の意味：金額ではない。「海外の人が実際にお金を払った」という事実が自信になる。$10でも$15でも同じ価値がある。',
      },
      {
        range: 'Day 56〜75',
        title: 'レビューを集めて信頼を作る',
        time: '1日あたり20〜30分',
        sections: [
          {
            label: '信頼の積み上げ',
            tasks: [
              {
                text: '購入者全員にフォローアップメッセージを送る',
                detail:
                  '「How did the reading resonate with you?」の一言。Claudeでテンプレを作る。返信が来たらレビューをお願いする',
                tags: ['AI下書き'],
              },
              {
                text: 'レビューが来たらKo-fiとSNSに転載',
                detail:
                  "「Client said: '...' 」形式で投稿。社会的証明が次の購入者を呼ぶ",
                tags: [],
              },
              {
                text: 'Notion AIで購入者情報・鑑定記録・フォローアップを一元管理',
                tags: ['Notion AI'],
              },
            ],
          },
        ],
        note: 'この期間の目標売上：月$50〜$100。3件/月の鑑定で達成できる金額。焦らない。',
      },
    ],
    milestone: {
      title: 'Phase 3 完了チェック（75日目）',
      items: [
        '最初の外貨収入が発生した（金額問わず）',
        'Ko-fiにレビューが1件以上ある',
        '全自動ラインが少なくとも1回動いた',
        'Substackの有料読者が1人以上いる',
        '月$50以上の収益がある',
      ],
      note: 'ここまで来たら、ビジネスが「存在」している。あとは育てるだけ。',
    },
  },
  {
    id: 3,
    label: 'Phase 4',
    title: '拡張期',
    days: '76〜90日',
    sub: '月$300〜$500へ。商品追加・AI活用の深化・他事業への転用設計。',
    color: '#8B6E4E',
    bg: 'rgba(139,110,78,0.08)',
    days_data: [
      {
        range: 'Day 76〜83',
        title: '商品ラインナップを広げる',
        time: '1日あたり1〜2時間',
        sections: [
          {
            label: '商品追加',
            tasks: [
              {
                text: '5カードリーディング追加（$25〜$35）',
                detail:
                  '3カードより深い鑑定。プロンプトテンプレートをClaudeで拡張版に改良',
                tags: ['AI作業'],
              },
              {
                text: '月次タロットガイドPDF追加（$10〜$15）',
                detail:
                  '毎月のエネルギー・注目カード・各星座へのメッセージ。月1回Claudeで生成して販売',
                tags: [],
              },
              {
                text: 'Zoom個別鑑定（限定月3〜5枠）を開始（$40〜$80）',
                detail: '英語での会話に不安がある場合はまずチャット鑑定から',
                tags: [],
              },
            ],
          },
        ],
        note: '',
      },
      {
        range: 'Day 84〜90',
        title: 'AI活用を他事業に転用する準備',
        time: '振り返りと設計の時間',
        sections: [
          {
            label: '棚卸しと次の設計',
            tasks: [
              {
                text: '90日間で習得したスキルを棚卸し',
                detail:
                  '・プロンプトエンジニアリング（Claude）\n・自動化フロー構築（Zapier）\n・スケジュール配信（Buffer）\n・デジタル商品販売（Ko-fi）\n・ニュースレター運営（Substack）\n・デザイン（Canva）',
                tags: [],
              },
              {
                text: 'この構造をどの事業に転用できるか考える',
                detail:
                  '「プロンプト→PDF商品→Ko-fi販売→Zapier自動化」の型は、占い以外の知的商品（料理レシピ、コーチング、語学など）にも完全に転用できる',
                tags: [],
              },
              {
                text: '次の90日の計画を1つ選んで立てる',
                detail:
                  '・TikTok動画参入\n・KaryaKarsa（インドネシア）への展開\n・Ghostへの移行（手数料0%化）\n上記から1つ',
                tags: [],
              },
            ],
          },
        ],
        note: '90日後の姿：月$300〜500の外貨収入 ＋ AIツール6種の実戦経験 ＋ 他事業に転用できる自動化の型。これが本当の資産。',
      },
    ],
    milestone: {
      title: '90日完了チェック',
      items: [
        '海外から外貨が入るビジネスが稼働している',
        'AIエージェントが寝ている間も働いている',
        'Claude・Zapier・Buffer・Canva・Substackを実戦で習得した',
        'この型を次の事業にコピーできる設計図がある',
        '3ヶ月前とは別人になっている',
      ],
      note: '',
    },
  },
];

const TAG_COLORS = {
  AI作業: { bg: 'rgba(44,100,44,0.1)', color: '#1A5C1A' },
  AI下書き: { bg: 'rgba(44,100,44,0.1)', color: '#1A5C1A' },
  AIに聞く: { bg: 'rgba(44,100,44,0.1)', color: '#1A5C1A' },
  AI自動化: { bg: 'rgba(44,100,44,0.1)', color: '#1A5C1A' },
  全自動: { bg: 'rgba(44,100,44,0.15)', color: '#0F4010' },
  Claude: { bg: 'rgba(44,100,44,0.1)', color: '#1A5C1A' },
  Zapier: { bg: 'rgba(12,68,124,0.1)', color: '#0C447C' },
  Buffer: { bg: 'rgba(12,68,124,0.1)', color: '#0C447C' },
  Canva: { bg: 'rgba(99,26,200,0.08)', color: '#5A0FA0' },
  Notion: { bg: 'rgba(99,26,200,0.08)', color: '#5A0FA0' },
  'Notion AI': { bg: 'rgba(99,26,200,0.08)', color: '#5A0FA0' },
  必須: { bg: 'rgba(180,50,50,0.1)', color: '#8B1A1A' },
  自動化: { bg: 'rgba(12,68,124,0.1)', color: '#0C447C' },
  default: { bg: 'rgba(139,110,78,0.1)', color: '#8B6E4E' },
};

function Tag({ label }) {
  const c = TAG_COLORS[label] || TAG_COLORS.default;
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '0.62rem',
        padding: '1px 7px',
        borderRadius: '10px',
        marginLeft: '5px',
        verticalAlign: 'middle',
        background: c.bg,
        color: c.color,
        fontFamily: 'sans-serif',
        letterSpacing: '0.03em',
      }}
    >
      {label}
    </span>
  );
}

function DayCard({ day, color }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.65)',
        border: '1px solid rgba(139,110,78,0.18)',
        borderRadius: '8px',
        marginBottom: '0.65rem',
        overflow: 'hidden',
      }}
    >
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.85rem 1rem',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            flexShrink: 0,
            background: color + '20',
            color: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.65rem',
            fontWeight: 600,
            fontFamily: 'sans-serif',
          }}
        >
          {day.range.replace('Day ', '').replace('〜', '–')}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '0.9rem',
              fontWeight: 500,
              color: '#1C0F05',
              lineHeight: 1.3,
            }}
          >
            {day.title}
          </div>
          <div
            style={{
              fontSize: '0.68rem',
              color: '#8B6E4E',
              fontFamily: 'sans-serif',
              marginTop: 2,
            }}
          >
            {day.time}
          </div>
        </div>
        <div
          style={{
            fontSize: '0.65rem',
            color: '#8B6E4E',
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        >
          ▼
        </div>
      </div>
      {open && (
        <div style={{ padding: '0 1rem 1rem' }}>
          {day.sections.map((sec, si) => (
            <div key={si}>
              <div
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#8B6E4E',
                  fontFamily: 'sans-serif',
                  borderTop: '1px solid rgba(139,110,78,0.12)',
                  paddingTop: '0.65rem',
                  margin: '0.7rem 0 0.45rem',
                }}
              >
                {sec.label}
              </div>
              {sec.tasks.map((task, ti) => (
                <div
                  key={ti}
                  style={{
                    display: 'flex',
                    gap: '0.6rem',
                    alignItems: 'flex-start',
                    marginBottom: '0.6rem',
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: color,
                      flexShrink: 0,
                      marginTop: 6,
                    }}
                  />
                  <div
                    style={{
                      fontSize: '0.83rem',
                      color: '#2C1A0E',
                      lineHeight: 1.55,
                    }}
                  >
                    <span>{task.text}</span>
                    {task.tags &&
                      task.tags.map((t) => <Tag key={t} label={t} />)}
                    {task.detail && (
                      <div
                        style={{
                          marginTop: '0.35rem',
                          fontSize: '0.75rem',
                          color: '#6B4A2A',
                          background: 'rgba(139,110,78,0.06)',
                          borderRadius: '4px',
                          padding: '0.4rem 0.65rem',
                          lineHeight: 1.6,
                          fontFamily: 'sans-serif',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {task.detail}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
          {day.note && (
            <div
              style={{
                background: 'rgba(139,110,78,0.08)',
                borderRadius: '6px',
                padding: '0.6rem 0.85rem',
                marginTop: '0.75rem',
                fontSize: '0.77rem',
                color: '#5C3A1A',
                lineHeight: 1.6,
                fontFamily: 'sans-serif',
              }}
            >
              <b style={{ color: '#2C1A0E' }}>📌 </b>
              {day.note}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Roadmap() {
  const [phase, setPhase] = useState(0);
  const p = PHASES[phase];

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(160deg,#F7F0E6 0%,#EDE3D4 50%,#E4D5C0 100%)',
        fontFamily: 'Georgia, serif',
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          padding: '2rem 1rem 1.5rem',
          borderBottom: '1px solid rgba(139,110,78,0.25)',
        }}
      >
        <p
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#8B6E4E',
            margin: '0 0 0.5rem',
            fontFamily: 'sans-serif',
          }}
        >
          90-Day Action Roadmap
        </p>
        <h1
          style={{
            fontSize: 'clamp(1.3rem,4vw,1.9rem)',
            fontWeight: 400,
            color: '#1C0F05',
            margin: '0 0 0.3rem',
          }}
        >
          海外タロットビジネス
        </h1>
        <p
          style={{
            fontSize: '0.75rem',
            color: '#8B6E4E',
            fontFamily: 'sans-serif',
          }}
        >
          AI自動化 × 外貨収益 × スキル習得を同時に進める行動指針
        </p>
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '1.5rem 1rem' }}>
        {/* Phase tabs */}
        <div
          style={{
            display: 'flex',
            gap: '0.4rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          {PHASES.map((ph, i) => (
            <button
              key={i}
              onClick={() => setPhase(i)}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: '20px',
                border: `1px solid ${
                  i === phase ? ph.color : 'rgba(139,110,78,0.35)'
                }`,
                background: i === phase ? ph.color : 'transparent',
                color: i === phase ? '#FAF5EE' : '#8B6E4E',
                fontSize: '0.7rem',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                fontFamily: 'sans-serif',
                transition: 'all 0.15s',
              }}
            >
              {ph.label}｜{ph.title}
              <span style={{ opacity: 0.7, marginLeft: 4 }}>{ph.days}</span>
            </button>
          ))}
        </div>

        {/* Phase header */}
        <div
          style={{
            background: p.bg,
            borderRadius: '8px',
            padding: '1rem 1.2rem',
            marginBottom: '1.2rem',
          }}
        >
          <p
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: p.color,
              fontFamily: 'sans-serif',
              margin: '0 0 0.25rem',
            }}
          >
            {p.label} / {p.days}
          </p>
          <p
            style={{
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#1C0F05',
              margin: '0 0 0.25rem',
            }}
          >
            {p.title}
          </p>
          <p
            style={{
              fontSize: '0.78rem',
              color: '#5C3A1A',
              margin: 0,
              fontFamily: 'sans-serif',
            }}
          >
            {p.sub}
          </p>
        </div>

        {/* Day cards */}
        {p.days_data.map((day, i) => (
          <DayCard key={i} day={day} color={p.color} />
        ))}

        {/* Milestone */}
        <div
          style={{
            background: p.bg,
            border: `1px solid ${p.color}40`,
            borderRadius: '8px',
            padding: '1rem 1.2rem',
            marginTop: '0.5rem',
          }}
        >
          <p
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: p.color,
              fontFamily: 'sans-serif',
              margin: '0 0 0.4rem',
            }}
          >
            ✓ {p.milestone.title}
          </p>
          <div
            style={{
              fontSize: '0.82rem',
              color: '#2C1A0E',
              lineHeight: 1.8,
              fontFamily: 'sans-serif',
            }}
          >
            {p.milestone.items.map((item, i) => (
              <div key={i}>✓ {item}</div>
            ))}
          </div>
          {p.milestone.note && (
            <div
              style={{
                marginTop: '0.75rem',
                fontSize: '0.78rem',
                color: p.color,
                fontFamily: 'sans-serif',
                fontWeight: 500,
              }}
            >
              {p.milestone.note}
            </div>
          )}
        </div>

        {/* AI Tools (Phase 4 only) */}
        {phase === 3 && (
          <div
            style={{
              background: 'rgba(44,100,44,0.06)',
              border: '1px solid rgba(44,100,44,0.2)',
              borderRadius: '8px',
              padding: '1rem 1.2rem',
              marginTop: '1.2rem',
            }}
          >
            <p
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#1A5C1A',
                fontFamily: 'sans-serif',
                margin: '0 0 0.75rem',
              }}
            >
              90日間で使うAIツール一覧
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.6rem',
              }}
            >
              {[
                [
                  'Claude（claude.ai）',
                  '鑑定文生成・プロンプト設計・文章全般。月約$20。最も使用頻度が高い',
                ],
                [
                  'Zapier（zapier.com）',
                  '自動化フロー。Ko-fi注文→AI生成→メール送付の連携。無料プランから',
                ],
                [
                  'Buffer（buffer.com）',
                  'SNS投稿スケジューラー。1ヶ月分をまとめて予約配信。無料プランあり',
                ],
                [
                  'Canva（canva.com）',
                  'PDF鑑定書・SNS画像デザイン。無料プランで十分。AI機能も使える',
                ],
                [
                  'Notion AI（notion.so）',
                  '購入者管理・プロンプト保存・事業メモ。AI機能で要約・タグ付け',
                ],
                [
                  'ChatGPT（openai.com）',
                  'Claudeの補助として。画像生成（DALL-E）はSNS素材に使える',
                ],
              ].map(([name, desc], i) => (
                <div
                  key={i}
                  style={{
                    fontSize: '0.77rem',
                    fontFamily: 'sans-serif',
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ fontWeight: 600, color: '#1A5C1A' }}>
                    {name}
                  </span>
                  <br />
                  <span style={{ color: '#3D2C1A' }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
