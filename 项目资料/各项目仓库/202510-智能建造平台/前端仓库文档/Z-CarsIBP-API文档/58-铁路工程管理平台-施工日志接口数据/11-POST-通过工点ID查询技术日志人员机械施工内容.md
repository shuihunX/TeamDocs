# 通过工点ID查询技术日志人员机械施工内容

**接口地址**：`/znjz/ibp-service/api/construction/log/getBuilderListByEbsId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：通过工点ID查询技术日志人员机械施工内容

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 工点ID | body | true | string | string |
| pi | 页码 | body | true | string | string |
| ps | 页尺寸 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBuilderListByEbsIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | BuilderListByEbsIdVO | BuilderListByEbsIdVO |
| └─ data | 人员机械施工内容列表 | array | BuilderInfoVO |
| │ └─ recordid | 施工日志记录ID | string | string |
| │ └─ diarydate | 日志日期 | string | string |
| │ └─ name | 人员工种或机械名称 | string | string |
| │ └─ number | 数量 | integer(int32) | integer(int32) |
| └─ refreshTime | 下次增量查询使用的更新时间 | string | string |
| └─ extData | 扩展数据 | ExtData | ExtData |
| │ └─ total | 总记录数 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 人员机械施工内容列表
      {
        "recordid": "", // 施工日志记录ID
        "diarydate": "", // 日志日期
        "name": "", // 人员工种或机械名称
        "number": 0 // 数量
      }
    ],
    "refreshTime": "", // 下次增量查询使用的更新时间
    "extData": { // 扩展数据
      "total": "" // 总记录数
    }
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
