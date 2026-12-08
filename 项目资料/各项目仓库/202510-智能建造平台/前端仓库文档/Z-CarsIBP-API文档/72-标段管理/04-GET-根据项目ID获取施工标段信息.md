# 根据项目ID获取施工标段信息

**接口地址**：`/znjz/ibp-service/api/section/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID获取施工标段信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| containerTypeId |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSectionInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SectionInfoVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id |  | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ projectName |  | string | string |
| └─ code | 编码 | string | string |
| └─ startMile | 开始里程 | string | string |
| └─ endMile | 结束里程 | string | string |
| └─ centerDistance | 中心里程 | string | string |
| └─ length | 标段长度 | string | string |
| └─ description | 项目描述 | string | string |
| └─ priority | 排序 | string | string |
| └─ contractAmount | 合同额 | number | number |
| └─ containerTypeId | 标段分包类型ID | string | string |
| └─ containerType | 分包类型名 | string | string |
| └─ subcontractMark | 分包类型下级类型 | string | string |
| └─ subcontractMarkName | 分包类型下级类型名称 | string | string |
| └─ superMarkName | 分包类型下级类型名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "", // 创建时间
      "updateTime": "", // 修改时间
      "id": 0,
      "sectionName": "", // 标段名称
      "projectId": 0, // 项目ID
      "projectName": "",
      "code": "", // 编码
      "startMile": "", // 开始里程
      "endMile": "", // 结束里程
      "centerDistance": "", // 中心里程
      "length": "", // 标段长度
      "description": "", // 项目描述
      "priority": "", // 排序
      "contractAmount": 0, // 合同额
      "containerTypeId": "", // 标段分包类型ID
      "containerType": "", // 分包类型名
      "subcontractMark": "", // 分包类型下级类型
      "subcontractMarkName": "", // 分包类型下级类型名称
      "superMarkName": "" // 分包类型下级类型名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-标段管理>)
