# 根据项目ID获取不同的专业投资

**接口地址**：`/znjz/ibp-service/api/project-inv-summary/major/{projectId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取不同专业的投资信息等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMajorInvVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MajorInvVo |
| └─ majorName | 专业名称 | string | string |
| └─ totalInvestment | 总投资额（亿） | number | number |
| └─ completedAmount | 累计完成（亿） | number | number |
| └─ completedRate | 完成率 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "majorName": "", // 专业名称
      "totalInvestment": 0, // 总投资额（亿）
      "completedAmount": 0, // 累计完成（亿）
      "completedRate": 0 // 完成率
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-工程投资>)
