# AI 術語・台灣用法對照

整理 AI 常見英文術語在台灣的實際用法：要不要翻、大家口語怎麼講、正式文件怎麼寫。給寫報告、帶討論、翻文件時卡在「這個詞到底要不要中文化」的人。

**線上瀏覽：<https://ilovecat1005.github.io/zh-tw-ai-glossary/>**

## 立場

這份對照記錄的是台灣社群的實際慣例，不是訂標準。幾個觀察先講在前面：

- **很多詞不翻才是主流**：token、prompt、MCP、system prompt，硬翻反而没人聽懂
- **簡體圈的詞已經滲透進台灣口語**：「上下文」就是例子——文件可以堅持「脈絡」，但開會大家都講上下文，兩種都收
- **同一個詞不同場合不同譯**：inference 學術上是「推論」，口語有人講「推理」

收錄標準只有一個：寫台灣的人實際會講的版本，並且說清楚哪些是正式用法、哪些是口語。

## 加詞條

所有內容都在 `terms.js`，一個詞一個物件。改完開 PR 就好，線上頁面會直接吃到。覺得某個條目的講法過時也歡迎開 issue 戰。

## 開發

純靜態頁面，零依賴：

```bash
git clone https://github.com/ilovecat1005/zh-tw-ai-glossary.git
cd zh-tw-ai-glossary
python3 -m http.server 8080
node --check terms.js && node --check app.js   # 改完至少跑一下語法檢查
```

## 授權

MIT

## 已併入 de-slop

詞條已併入 [de-slop](https://github.com/ilovecat1005/de-slop) 的「詞彙表」頁（線上：<https://ilovecat1005.github.io/de-slop/>，點「詞彙表」），與台灣用語檢查放在一起維護。這個 repo 不刪除，保留歷史；新詞條請到 de-slop 提出。
