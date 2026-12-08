# 根据工点ID查询最新隧道数据

**接口地址**：`/znjz/ibp-service/api/tun/queryTunDataBySiteId`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据工点ID查询最新隧道数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 工点ID | query | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTunnelSiteDataVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | TunnelSiteDataVO | TunnelSiteDataVO |
| └─ gdName | 工点名称 | string | string |
| └─ zzmMileStoneWithDK | 掌子面里程 | string | string |
| └─ ygMileStoneWithDK | 仰拱里程 | string | string |
| └─ ecMileStoneWithDK | 二衬里程 | string | string |
| └─ wyActStr | 当前掌子面围岩等级 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "gdName": "", // 工点名称
    "zzmMileStoneWithDK": "", // 掌子面里程
    "ygMileStoneWithDK": "", // 仰拱里程
    "ecMileStoneWithDK": "", // 二衬里程
    "wyActStr": "" // 当前掌子面围岩等级
  }
}
```

[返回目录](<../目录.md#tag-隧道数据>)
