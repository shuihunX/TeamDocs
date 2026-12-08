# 分页查询定时任务

**接口地址**：`/znjz/ibp-service/api/quartz/job/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询定时任务

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query | 用户分页查询参数 | query | true | QuartzJobQuery | QuartzJobQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ jobName | 任务名称 |  | false | string | string |
| └─ jobGroup | 任务组 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultQuartzJobVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultQuartzJobVO | PageResultQuartzJobVO |
| └─ records | 数据列表 | array | QuartzJobVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ jobName | 任务名称 | string | string |
| │ └─ jobGroup | 任务组 | string | string |
| │ └─ beanName | Bean名称 | string | string |
| │ └─ methodName | 方法名称 | string | string |
| │ └─ params | 参数 | string | string |
| │ └─ cronExpression | Cron表达式 | string | string |
| │ └─ status | 状态 1:启用 0:禁用 | integer(int32) | integer(int32) |
| │ └─ description | 任务描述 | string | string |
| │ └─ runningStatus | 运行状态 | string | string |
| │ └─ previousFireTime | 上次执行时间 | string(date-time) | string(date-time) |
| │ └─ nextFireTime | 下次执行时间 | string(date-time) | string(date-time) |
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
        "id": 0, // 主键ID
        "jobName": "", // 任务名称
        "jobGroup": "", // 任务组
        "beanName": "", // Bean名称
        "methodName": "", // 方法名称
        "params": "", // 参数
        "cronExpression": "", // Cron表达式
        "status": 0, // 状态 1:启用 0:禁用
        "description": "", // 任务描述
        "runningStatus": "", // 运行状态
        "previousFireTime": "", // 上次执行时间
        "nextFireTime": "" // 下次执行时间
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

[返回目录](<../目录.md#tag-定时任务管理>)
