# 分页查询标段信息

**接口地址**：`/znjz/ibp-service/api/section/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询标段信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| queryDTO | 用户分页查询参数 | query | true | SectionPageQueryDTO | SectionPageQueryDTO |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ projectId | 项目ID |  | false | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultSectionInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultSectionInfoVO | PageResultSectionInfoVO |
| └─ records | 数据列表 | array | SectionInfoVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id |  | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ projectName |  | string | string |
| │ └─ code | 编码 | string | string |
| │ └─ startMile | 开始里程 | string | string |
| │ └─ endMile | 结束里程 | string | string |
| │ └─ centerDistance | 中心里程 | string | string |
| │ └─ length | 标段长度 | string | string |
| │ └─ description | 项目描述 | string | string |
| │ └─ priority | 排序 | string | string |
| │ └─ contractAmount | 合同额 | number | number |
| │ └─ containerTypeId | 标段分包类型ID | string | string |
| │ └─ containerType | 分包类型名 | string | string |
| │ └─ subcontractMark | 分包类型下级类型 | string | string |
| │ └─ subcontractMarkName | 分包类型下级类型名称 | string | string |
| │ └─ superMarkName | 分包类型下级类型名称 | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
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
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-标段管理>)
