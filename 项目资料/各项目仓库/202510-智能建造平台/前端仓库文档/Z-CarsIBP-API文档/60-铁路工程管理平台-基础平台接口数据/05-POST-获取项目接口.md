# 获取项目接口

**接口地址**：`/znjz/ibp-service/api/bp/project/{projectId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpProjectVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpProjectVO |
| └─ prjid |  | string | string |
| └─ prjname |  | string | string |
| └─ code |  | string | string |
| └─ type |  | string | string |
| └─ proconstructionnatureId |  | string | string |
| └─ prophaseId |  | string | string |
| └─ prjshortname |  | string | string |
| └─ startmile |  | string | string |
| └─ endmile |  | string | string |
| └─ descrition |  | string | string |
| └─ priority |  | integer(int32) | integer(int32) |
| └─ startlxMileage |  | string | string |
| └─ stoplxMileage |  | string | string |
| └─ isleaf |  | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "prjid": "",
      "prjname": "",
      "code": "",
      "type": "",
      "proconstructionnatureId": "",
      "prophaseId": "",
      "prjshortname": "",
      "startmile": "",
      "endmile": "",
      "descrition": "",
      "priority": 0,
      "startlxMileage": "",
      "stoplxMileage": "",
      "isleaf": 0
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
