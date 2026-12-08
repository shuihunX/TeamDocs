# 获取标段工作区域信息

**接口地址**：`/znjz/ibp-service/api/bp/project/workArea/{sectionId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段工作区域信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpWorkAreaVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpWorkAreaVO |
| └─ containerid |  | string | string |
| └─ name |  | string | string |
| └─ code |  | string | string |
| └─ containercategoryId |  | string | string |
| └─ containercategory |  | string | string |
| └─ startMileage |  | string | string |
| └─ stopMileage |  | string | string |
| └─ centerdistance |  | string | string |
| └─ length |  | string | string |
| └─ descrition |  | string | string |
| └─ priority |  | integer(int32) | integer(int32) |
| └─ orgId |  | string | string |
| └─ basicId |  | string | string |
| └─ basicName |  | string | string |
| └─ subcontractId |  | string | string |
| └─ subcontractName |  | string | string |
| └─ parentoperationarea |  | string | string |
| └─ isleaf |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "containerid": "",
      "name": "",
      "code": "",
      "containercategoryId": "",
      "containercategory": "",
      "startMileage": "",
      "stopMileage": "",
      "centerdistance": "",
      "length": "",
      "descrition": "",
      "priority": 0,
      "orgId": "",
      "basicId": "",
      "basicName": "",
      "subcontractId": "",
      "subcontractName": "",
      "parentoperationarea": "",
      "isleaf": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
