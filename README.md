# personal-portfolio
My personal portfolio website built with HTML, CSS, and JavaScript.

## Git Revert 版本回復紀錄

我在這次作業中使用 git revert 回復某個 commit，原因是我想嘗試不同的網站背景配色，因此將原本的奶白色背景改為淺黃色。實際預覽後，發現黃色背景與原本的薰衣草紫配色較不協調，也不符合一開始設定的簡約風格，因此決定恢復原本的背景顏色。

- 原始修改：`style: experiment with yellow background color`
- 回復指令：`git revert --no-edit HEAD`
- 回復結果：網站恢復原本的奶白色背景，其他功能不受影響。

透過這次操作，我了解到 git revert 並不是刪除原本的 commit，而是新增一筆 commit 來抵銷之前的修改，因此可以保留完整的版本紀錄。
