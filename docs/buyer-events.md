# 官网询盘统计验收

网站将下列事件写入浏览器 dataLayer。每个事件仅含 event、kind 和 language（en、de、es、fr）。未发布 GTM 配置前，不能据此断言 GA4 已接收数据。Vercel 预览和本地构建不加载正式 GTM 与 Apollo 脚本。

| event | kind | 记录时点 |
|---|---|---|
| catalog_compare | results / no_results | 买家发起选型，区分有无匹配 |
| catalog_download_click | catalog / pdf | 点击目录或 PDF，不能证明下载成功 |
| buyer_contact_click | email / whatsapp / phone | 点击联系入口，不能证明发送或接听 |
| inquiry_draft | sample / contact / request / selection | 成功生成新草稿 |
| inquiry_accepted | sample / contact / request / selection | 接收流程返回 202，仍需核对 CRM 落库 |

## GTM 和 GA4

1. 在既有容器中核对 Google 标签对应的数据流。按现有同意机制限制统计。避免重复安装 GA4。
2. 创建版本 2 数据层变量 kind、language。建立自定义事件触发器，匹配下方正则。事件名称使用内置 Event，事件参数映射为 buyer_action_type、catalog_language。
3. 不转发 Click URL、表单输入、搜索文本、邮箱、姓名、电话、草稿或询盘编号。审查自动出站点击和表单互动采集，避免重复计数及传递带参链接。
4. 在 GA4 创建两个事件范围自定义维度。按渠道、语言、落地页比较有匹配的选型次数、草稿、点击和接收数。邮件点击和 CRM 提交是并列路径，不应强制串联成同一漏斗。
5. 在隔离的数据流中检查事件后再发布配置。有效线索须由销售核对 CRM 记录，不能直接用点击数替代。检查 Google Search Console 域名所有权和正式站点地图后再分析收录率。

```
^(catalog_compare|catalog_download_click|buyer_contact_click|inquiry_draft|inquiry_accepted)$
```

本地验证命令为 `python tools/test-buyer-events.py 3222`，端口可替换为本地生产构建端口。脚本拦截外部请求，验证事件字段与重复操作，不会提交真实询盘。
