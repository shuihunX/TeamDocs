# 分页查询接口调用日志

**接口地址**：`/znjz/ibp-service/api/apicalllog/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询接口调用日志

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query | 接口调用日志分页查询 | query | true | ApiCallLogPageQuery | ApiCallLogPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ username | 调用用户(用户名/姓名 模糊匹配) |  | false | string | string |
| └─ requestUri | 请求URI(模糊匹配) |  | false | string | string |
| └─ method | HTTP方法 |  | false | string | string |
| └─ responseStatus | 响应状态码 |  | false | integer(int32) | integer(int32) |
| └─ isSuccess | 是否成功 (0:失败 1:成功) |  | false | integer(int32) | integer(int32) |
| └─ beginTime | 调用开始时间 |  | false | string(date-time) | string(date-time) |
| └─ endTime | 调用结束时间 |  | false | string(date-time) | string(date-time) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultApiCallLogVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultApiCallLogVO | PageResultApiCallLogVO |
| └─ records | 数据列表 | array | ApiCallLogVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 日志ID | integer(int64) | integer(int64) |
| │ └─ userId | 调用用户ID | integer(int64) | integer(int64) |
| │ └─ username | 调用用户名(读时批量解析) | string | string |
| │ └─ method | HTTP方法 | string | string |
| │ └─ requestUri | 请求URI | string | string |
| │ └─ queryString | 查询参数 | string | string |
| │ └─ clientIp | 客户端IP | string | string |
| │ └─ controllerName | Controller类名 | string | string |
| │ └─ methodName | 方法名 | string | string |
| │ └─ responseStatus | 响应状态码 | integer(int32) | integer(int32) |
| │ └─ costMs | 耗时(毫秒) | integer(int64) | integer(int64) |
| │ └─ isSuccess | 是否成功 (0:失败 1:成功) | integer(int32) | integer(int32) |
| │ └─ exceptionMsg | 异常信息 | string | string |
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
        "id": 0, // 日志ID
        "userId": 0, // 调用用户ID
        "username": "", // 调用用户名(读时批量解析)
        "method": "", // HTTP方法
        "requestUri": "", // 请求URI
        "queryString": "", // 查询参数
        "clientIp": "", // 客户端IP
        "controllerName": "", // Controller类名
        "methodName": "", // 方法名
        "responseStatus": 0, // 响应状态码
        "costMs": 0, // 耗时(毫秒)
        "isSuccess": 0, // 是否成功 (0:失败 1:成功)
        "exceptionMsg": "" // 异常信息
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

[返回目录](<../目录.md#tag-接口调用日志管理>)
