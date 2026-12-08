# 分页查询熔断配置

**接口地址**：`/znjz/ibp-service/api/circuit-breaker/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询熔断配置

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query |  | query | true | CircuitBreakerPageQuery | CircuitBreakerPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ apiPath |  |  | false | string | string |
| └─ status |  |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultCircuitBreakerVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultCircuitBreakerVO | PageResultCircuitBreakerVO |
| └─ records | 数据列表 | array | CircuitBreakerVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ apiPath | 接口路径 | string | string |
| │ └─ failureRateThreshold | 失败率阈值（百分比） | integer(int32) | integer(int32) |
| │ └─ waitDurationInOpenState | 熔断开启后等待时间（秒） | integer(int32) | integer(int32) |
| │ └─ slidingWindowSize | 滑动窗口大小 | integer(int32) | integer(int32) |
| │ └─ minimumNumberOfCalls | 最小调用次数 | integer(int32) | integer(int32) |
| │ └─ permittedCallsHalfOpen | 半开状态允许通过的请求数 | integer(int32) | integer(int32) |
| │ └─ status | 状态：1-启用 0-禁用 | integer(int32) | integer(int32) |
| │ └─ remark | 备注 | string | string |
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
        "apiPath": "", // 接口路径
        "failureRateThreshold": 0, // 失败率阈值（百分比）
        "waitDurationInOpenState": 0, // 熔断开启后等待时间（秒）
        "slidingWindowSize": 0, // 滑动窗口大小
        "minimumNumberOfCalls": 0, // 最小调用次数
        "permittedCallsHalfOpen": 0, // 半开状态允许通过的请求数
        "status": 0, // 状态：1-启用 0-禁用
        "remark": "" // 备注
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

[返回目录](<../目录.md#tag-网关熔断配置>)
