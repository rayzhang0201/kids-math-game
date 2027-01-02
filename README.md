# 貓咪數學街

給幼稚園到小學一、二年級孩子玩的數學闖關遊戲。照課綱單元選關卡，題目隨機、全程語音，整關都沒答錯就送貼紙。
單元名稱與順序參考均一教育平台「一年級 類南一版」章節表，題目皆為自行設計。

## 目前進度

一年級上 9 個單元、一年級下 9 個單元全部完成。二年級尚未開始。

## 檔案

- `index.html`：入口
- `js/art.js`：圖案；`js/core.js`：語音、亂數、出題工具；`js/kit.js`：積木、時鐘、圖形、加減法等共用題型；`js/app.js`：畫面與流程
- `js/units/index.js`：年級與單元目錄；`js/units/g1a-1.js` 等：一個單元一個檔
- `js/coins.js`、`css/coins.css`：錢幣單元（原本的「換錢柑仔店」）；`coins/index.html` 可以單獨打開它
- 不要用 iframe 放單元：正式網站上會卡在載入畫面
- `js/write.js`：手寫板、數字辨識、描寫；`js/digits.js`：辨識模型參數（由 `tools/train_digits.py` 產生）；`css/write.css`
- `js/users.js`：角色（名字、大頭貼、換人玩），做法和 snow-animal-puzzle 相同
- `ios-offline/`：iPhone 離線版，安裝方法見裡面的 README
- `tests/`：自動試玩

不需要編譯。新增單元：寫一個 `js/units/<單元代號>.js`，呼叫 `unit(代號, 關卡)`，再加進 `index.html`。

## 設計原則

- 孩子不認字：題目、提示、答案都要唸出來，按鈕要有圖。
- 點東西、放東西時**不唸數字**，避免孩子只聽答案、不自己數。
- 選項有國字時，要給 `v`（語音），畫面會自動加上喇叭。
- 每次題目隨機，同一關不重複。答錯不扣分，先提示再試。
- 整關每一題都第一次就答對，才送貼紙；有答錯就鼓勵「再接再厲」。已經拿到的貼紙不會收回。
- 不要改掉存檔的名稱和關卡代號，否則孩子的貼紙會不見。

## 手寫題

- 答案是 0～99 的選擇題會自動改成手寫，每關最多 2 題，由 `PAD.mix` 處理，新單元不用另外寫。
- 也可以直接出題：`PAD.trace(1,5)` 描數字、`PAD.hear(1,10)` 聽寫。
- 辨識在裝置裡執行，不用網路。看不清楚、重寫、描不準都不算答錯；看得懂也要孩子按「對」才算作答。
- 訓練資料：MNIST（Yann LeCun、Corinna Cortes、Christopher Burges，CC BY-SA 3.0），加上 `tools/strokes.json` 的台灣字形。

## 角色

最多 12 個，全部存在這台裝置的瀏覽器，沒有 server，照片也不會上傳。

- `math-street-v1-users`：角色清單（照片縮成 256×256）
- `math-street-v1:<角色代號>`：一般單元的貼紙與紀錄
- `kam-a-tiam-v1:<角色代號>`：錢幣單元的貼紙與紀錄
- `math-street-v1`、`kam-a-tiam-v1`：加入角色功能前的紀錄，會轉給第一個建立的角色

## 測試

```
python3 tests/street.py            # 整條街：檢查題目並玩完每一關
python3 tests/users.py           # 角色、大頭貼、舊紀錄轉移
python3 tests/write.py           # 手寫辨識與手寫題
python3 tests/n.py            # 錢幣單元（另有 k.py、rnd.py、z2.py）
```

## 改壞了怎麼辦

`main` 是穩定版，新功能在分支上做。`git revert <版本>` 可退回某次修改；只有錢幣遊戲時的版本是 `7cbe03b`。
