# 围岩量测-处置信息列表接口

**接口地址**：`/znjz/ibp-service/api/bp/rock-mass/warnDealInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：围岩量测-处置信息列表接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| warnId |  | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWarnDealVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WarnDealVO |
| └─ id | 处置记录ID | string | string |
| └─ warnid | 报警ID | string | string |
| └─ warndealtime | 处置时间 | string | string |
| └─ dealuser | 处置人姓名 | string | string |
| └─ idcard | 处置人身份证号码 | string | string |
| └─ dealusertel | 处置人电话 | string | string |
| └─ handledesc | 处置类别id,用逗号隔开，并在最前面加上“λ&”标识,处置类别“其他”的id不写入此字段 | string | string |
| └─ closeflag | 是否关闭（0：未关闭、1：为已关闭） | string | string |
| └─ remark | 备注 | string | string |
| └─ account | 终端上传用户ID | string | string |
| └─ creatdate | 上传时间 | string | string |
| └─ useflag | 是否删除（0：删除、1：在用） | string | string |
| └─ dealuserinfoid | 处置用户账号ID | string | string |
| └─ handledescothers | 处置措施-其他-信息 | string | string |
| └─ handleinfos | 处置详情 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 处置记录ID
      "warnid": "", // 报警ID
      "warndealtime": "", // 处置时间
      "dealuser": "", // 处置人姓名
      "idcard": "", // 处置人身份证号码
      "dealusertel": "", // 处置人电话
      "handledesc": "", // 处置类别id,用逗号隔开，并在最前面加上“λ&”标识,处置类别“其他”的id不写入此字段
      "closeflag": "", // 是否关闭（0：未关闭、1：为已关闭）
      "remark": "", // 备注
      "account": "", // 终端上传用户ID
      "creatdate": "", // 上传时间
      "useflag": "", // 是否删除（0：删除、1：在用）
      "dealuserinfoid": "", // 处置用户账号ID
      "handledescothers": "", // 处置措施-其他-信息
      "handleinfos": "" // 处置详情
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-围岩量测接口>)
