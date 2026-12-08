# 平台-拌和站生产任务明细

**接口地址**：`/znjz/ibp-service/api/mixing/productionDetails`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站生产任务明细

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 yyyy-MM-dd | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 yyyy-MM-dd | body | false | string(date-time) | string(date-time) |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | true | string | string |
| majorName | 专业名称 | body | false | string | string |
| engineeringName | 工程名称 | body | false | string | string |
| partName | 施工部位 | body | false | string | string |
| strengthGrade | 强度等级 | body | false | string | string |
| taskStatus | 任务状态 1已下发 2生产中 3任务完成 | body | false | integer(int32) | integer(int32) |
| taskNo | 任务单号 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultMixTaskDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultMixTaskDetailVO | PageResultMixTaskDetailVO |
| └─ records | 数据列表 | array | MixTaskDetailVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ areaId | 区域ID | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ taskNo | 任务单号 | string | string |
| │ └─ taskStatus | 任务状态 | integer(int32) | integer(int32) |
| │ └─ taskStatusStr | 状态名称 | string | string |
| │ └─ projectIdStr | 拌和站项目ID | string | string |
| │ └─ sectionIdStr | 拌和站标段ID | string | string |
| │ └─ sectionAreaId | 拌和站区域ID | string | string |
| │ └─ sectionAreaName | 拌和站区域名称 | string | string |
| │ └─ majorName | 专业名称 | string | string |
| │ └─ engineeringName | 工程名称 | string | string |
| │ └─ partName | 工程部位 | string | string |
| │ └─ strengthGrade | 强度等级 | string | string |
| │ └─ designQuantity | 设计方量 | number(double) | number(double) |
| │ └─ moveQuantity | 增补方量 | number(double) | number(double) |
| │ └─ totalQuantity | 总方量 | number(double) | number(double) |
| │ └─ cumulativeQuantity | 完成方量 | number(double) | number(double) |
| │ └─ creationTime | 创建时间 | string(date-time) | string(date-time) |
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
        "id": 0, // 主键ID
        "sectionId": 0, // 标段ID
        "projectId": 0, // 项目ID
        "areaId": 0, // 区域ID
        "sectionName": "", // 标段名称
        "taskNo": "", // 任务单号
        "taskStatus": 0, // 任务状态
        "taskStatusStr": "", // 状态名称
        "projectIdStr": "", // 拌和站项目ID
        "sectionIdStr": "", // 拌和站标段ID
        "sectionAreaId": "", // 拌和站区域ID
        "sectionAreaName": "", // 拌和站区域名称
        "majorName": "", // 专业名称
        "engineeringName": "", // 工程名称
        "partName": "", // 工程部位
        "strengthGrade": "", // 强度等级
        "designQuantity": 0, // 设计方量
        "moveQuantity": 0, // 增补方量
        "totalQuantity": 0, // 总方量
        "cumulativeQuantity": 0, // 完成方量
        "creationTime": "" // 创建时间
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

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)
