# 获取标段工点点详细信息

**接口地址**：`/znjz/ibp-service/api/bp/project/site/{sectionId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段工点点详细信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpSiteVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpSiteVO |
| └─ containerId |  | string | string |
| └─ workPointName |  | string | string |
| └─ code |  | string | string |
| └─ startMileage |  | string | string |
| └─ stopMileage |  | string | string |
| └─ centerDistance |  | string | string |
| └─ length |  | string | string |
| └─ descrition |  | string | string |
| └─ properties |  | string | string |
| └─ majorType |  | string | string |
| └─ majorTypeName |  | string | string |
| └─ bridgeType |  | string | string |
| └─ priority |  | string | string |
| └─ basicid |  | string | string |
| └─ basicName |  | string | string |
| └─ subcontractid |  | string | string |
| └─ subcontractName |  | string | string |
| └─ areaid |  | string | string |
| └─ areaName |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "containerId": "",
      "workPointName": "",
      "code": "",
      "startMileage": "",
      "stopMileage": "",
      "centerDistance": "",
      "length": "",
      "descrition": "",
      "properties": "",
      "majorType": "",
      "majorTypeName": "",
      "bridgeType": "",
      "priority": "",
      "basicid": "",
      "basicName": "",
      "subcontractid": "",
      "subcontractName": "",
      "areaid": "",
      "areaName": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
