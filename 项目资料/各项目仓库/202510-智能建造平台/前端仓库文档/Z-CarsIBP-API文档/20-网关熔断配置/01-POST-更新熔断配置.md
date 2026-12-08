# 更新熔断配置

**接口地址**：`/znjz/ibp-service/api/circuit-breaker/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：更新熔断配置

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 主键ID（更新时必填） | body | false | integer(int64) | integer(int64) |
| apiPath | 接口路径 | body | true | string | string |
| failureRateThreshold | 失败率阈值（百分比） | body | true | integer(int32) | integer(int32) |
| waitDurationInOpenState | 熔断开启后等待时间（秒） | body | true | integer(int32) | integer(int32) |
| slidingWindowSize | 滑动窗口大小 | body | true | integer(int32) | integer(int32) |
| minimumNumberOfCalls | 最小调用次数 | body | true | integer(int32) | integer(int32) |
| permittedCallsHalfOpen | 半开状态允许通过的请求数 | body | true | integer(int32) | integer(int32) |
| status | 状态：1-启用 0-禁用 | body | false | integer(int32) | integer(int32) |
| remark | 备注 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultCircuitBreakerVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 熔断配置VO | CircuitBreakerVO | CircuitBreakerVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ apiPath | 接口路径 | string | string |
| └─ failureRateThreshold | 失败率阈值（百分比） | integer(int32) | integer(int32) |
| └─ waitDurationInOpenState | 熔断开启后等待时间（秒） | integer(int32) | integer(int32) |
| └─ slidingWindowSize | 滑动窗口大小 | integer(int32) | integer(int32) |
| └─ minimumNumberOfCalls | 最小调用次数 | integer(int32) | integer(int32) |
| └─ permittedCallsHalfOpen | 半开状态允许通过的请求数 | integer(int32) | integer(int32) |
| └─ status | 状态：1-启用 0-禁用 | integer(int32) | integer(int32) |
| └─ remark | 备注 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 熔断配置VO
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
}
```

[返回目录](<../目录.md#tag-网关熔断配置>)
