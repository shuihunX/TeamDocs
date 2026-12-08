# 获取有权限得工点信息列表

**接口地址**：`/znjz/ibp-service/api/machine/getSiteList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取有权限得工点信息列表

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDownloadSiteSimpleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DownloadSiteSimpleVO |
| └─ siteName | 工点名称 | string | string |
| └─ siteCode | 工点编码 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "siteName": "", // 工点名称
      "siteCode": "" // 工点编码
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
