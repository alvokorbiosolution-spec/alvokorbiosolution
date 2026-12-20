# 官网恢复及切换清单

## 源码恢复演练

在候选版本仓库根目录执行。请在受控磁盘保存备份，另存一份至企业私有存储。不要将 bundle 放进 public 或提交到仓库。浅克隆生成的旧 baseline.bundle 缺少父提交，不能用于恢复。GitHub 的源码 ZIP 也不含历史。

```sh
set -eu
umask 077
d=$(mktemp -d)
echo "$d"
branch=backup/pre-takeover-ecc24aa
git clone --single-branch -b "$branch" https://github.com/alvokorbiosolution-spec/alvokorbiosolution.git "$d/history"
git -C "$d/history" bundle create "$d/site.bundle" "refs/heads/$branch"
git clone -b "$branch" "$d/site.bundle" "$d/restored"
python3 tools/check-restore.py "$d/restored"
(cd "$d" && sha256sum site.bundle > site.bundle.sha256 && sha256sum -c site.bundle.sha256)
```

基线 ecc24aa 至候选 63b4e46 的检查结果如下。脚本读取候选 HEAD，忽略未提交改动。

- 从独立 bundle 还原 189 个提交，完整性检查通过。基线树为 5ad819aa0363d4eac1dc81aa41c156ba5d26741e。
- assets 下 93 个文件及 public 下 37 个文件的 Git 对象与模式保持一致，新增 5 张 WebP。
- 两份博客数据文件及 products.json 保持一致。enviko-products-91.json 前 112 条原始记录一致，108 个不同 slug。保留重复记录待人工核实。
- 品牌详情模板保留 UltiGlow™ 和 UltiWell®。

此检查只覆盖 Git 跟踪的内容。外部图片、数据库、存储桶、部署配置、域名及 CRM 需另行核对。备份分支和临时演练目录不能替代企业异地备份。

## 上线前逐项签核

1. 在域名所属团队记录正式项目、当前可用部署 ID、域名映射、DNS 值和 TTL，确认有权限恢复旧部署。保留 Coze 项目。未确认归属时停止切换。
2. 比对当前正式站和候选站的数据来源。若存在外部数据库或存储，单独导出并在隔离环境恢复，核对行数、文件校验值及读取权限。记录密钥名称和管理位置，禁止把值写入报告。
3. PR #2 的目标为 PR #1 分支。取得发布授权后，先将 #2 合入 codex/inquiry-seo，再对 #1 生成的预览重新验收。检查 main 的部署触发规则，正式切换获批后才合入 main。
4. 复测产品、博客、图片、下载、语言链接、中文离线管理工具和选型。询盘只测试草稿和模拟端点。真实 CRM、统计及搜索权限分别验证，未接通的功能不得标为已上线。
5. 记录批准人、时间和回退负责人。若原项目不能直接提升旧部署，先演练如何恢复原域名映射。未经批准不更改正式域名。

## 触发回退

正式域名证书异常、关键 URL 返回错误、产品或图片丢失、询盘路径异常时暂停发布。由已授权负责人在原项目恢复记录的稳定部署，跨项目时恢复原域名绑定及发生变化的 DNS 记录。保留新询盘，禁止用旧快照覆盖新增业务数据。复查 HTTPS、首页、产品详情、图片、博客、询盘草稿及 canonical，保存时间和响应结果。代码回退另开 PR，避免强推覆盖历史。
