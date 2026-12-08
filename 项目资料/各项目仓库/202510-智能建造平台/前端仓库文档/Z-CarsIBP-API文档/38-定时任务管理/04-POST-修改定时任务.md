# 修改定时任务

**接口地址**：`/znjz/ibp-service/api/quartz/job/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：修改定时任务

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 主键ID | body | false | integer(int64) | integer(int64) |
| jobName | 任务名称 | body | true | string | string |
| jobGroup | 任务组 | body | false | string | string |
| beanName | Bean名称 | body | true | string | string |
| methodName | 方法名称 | body | true | string | string |
| params | 参数 | body | false | string | string |
| cronExpression | Cron表达式 | body | true | string | string |
| status | 状态 1:启用 0:禁用 | body | true | integer(int32) | integer(int32) |
| description | 任务描述 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultVoid |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-定时任务管理>)
