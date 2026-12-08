# 分页查询项目信息

**接口地址**：`/znjz/ibp-service/api/project/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询项目信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| dto | 用户分页查询参数 | query | true | ProjectPageQueryDTO | ProjectPageQueryDTO |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ projectName | 项目名称 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultProjectInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultProjectInfoVO | PageResultProjectInfoVO |
| └─ records | 数据列表 | array | ProjectInfoVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | ID | integer(int64) | integer(int64) |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ type | 项目类型 | string | string |
| │ └─ typeName | 项目类型名称 | string | string |
| │ └─ proConstructionNatureId | 项目建设性质主键 | string | string |
| │ └─ proConstructionNatureName | 项目建设性质名称 | string | string |
| │ └─ prophaseId | 项目阶段主键 | string | string |
| │ └─ prophaseName | 项目阶段名称 | string | string |
| │ └─ projectShortName | 项目简称 | string | string |
| │ └─ startMile | 开始里程 | string | string |
| │ └─ endMile | 结束里程 | string | string |
| │ └─ description | 描述 | string | string |
| │ └─ code | 项目编码 | string | string |
| │ └─ isProjectShow | 项目是否显示状态 | integer(int32) | integer(int32) |
| │ └─ isExternalLink | 是否调外部链接 | integer(int32) | integer(int32) |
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
        "id": 0, // ID
        "projectName": "", // 项目名称
        "type": "", // 项目类型
        "typeName": "", // 项目类型名称
        "proConstructionNatureId": "", // 项目建设性质主键
        "proConstructionNatureName": "", // 项目建设性质名称
        "prophaseId": "", // 项目阶段主键
        "prophaseName": "", // 项目阶段名称
        "projectShortName": "", // 项目简称
        "startMile": "", // 开始里程
        "endMile": "", // 结束里程
        "description": "", // 描述
        "code": "", // 项目编码
        "isProjectShow": 0, // 项目是否显示状态
        "isExternalLink": 0 // 是否调外部链接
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

[返回目录](<../目录.md#tag-项目管理>)
