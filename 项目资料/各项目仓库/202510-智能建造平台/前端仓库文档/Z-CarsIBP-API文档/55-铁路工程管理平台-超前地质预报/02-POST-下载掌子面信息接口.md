# 下载掌子面信息接口

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getWorkingFaceInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载掌子面信息接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteID | 工点ID | body | true | string | string |
| sitecode | 工点编码 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultWorkingFaceVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | WorkingFaceVo | WorkingFaceVo |
| └─ dkilo | 掌子面里程值 | string | string |
| └─ dkname | 掌子面里程冠号 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "dkilo": "", // 掌子面里程值
    "dkname": "" // 掌子面里程冠号
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)
