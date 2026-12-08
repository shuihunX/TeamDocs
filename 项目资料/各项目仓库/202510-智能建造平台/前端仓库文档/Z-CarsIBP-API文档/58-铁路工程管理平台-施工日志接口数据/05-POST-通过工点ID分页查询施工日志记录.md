# 通过工点ID分页查询施工日志记录

**接口地址**：`/znjz/ibp-service/api/construction/log/getRecordListBySiteId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：工点ID、页码和每页条数均为必填项

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 工点ID | body | true | string | string |
| pi | 页码 | body | true | string | string |
| ps | 每页条数 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultConstructionLogRecordListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | ConstructionLogRecordListVO | ConstructionLogRecordListVO |
| └─ data | 施工日志记录列表 | array | ConstructionLogRecordVO |
| │ └─ recordid | 施工日志记录ID | string | string |
| │ └─ status | 审核状态 | string | string |
| │ └─ logtype | 日志类型 | string | string |
| │ └─ builder | 施工人 | string | string |
| │ └─ auditor | 审核人 | string | string |
| │ └─ diarydate | 日志日期 | string | string |
| │ └─ filldate | 填报日期 | string | string |
| │ └─ auditdate | 审核日期 | string | string |
| │ └─ file | 文件地址 | string | string |
| └─ refreshTime | 返回时间 | string | string |
| └─ extData | 扩展数据 | ExtData | ExtData |
| │ └─ total | 总记录数 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 施工日志记录列表
      {
        "recordid": "", // 施工日志记录ID
        "status": "", // 审核状态
        "logtype": "", // 日志类型
        "builder": "", // 施工人
        "auditor": "", // 审核人
        "diarydate": "", // 日志日期
        "filldate": "", // 填报日期
        "auditdate": "", // 审核日期
        "file": "" // 文件地址
      }
    ],
    "refreshTime": "", // 返回时间
    "extData": { // 扩展数据
      "total": "" // 总记录数
    }
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
