# 进度专项-项目级隧道进度指数

**接口地址**：`/znjz/ibp-service/api/zndx/projectTunnelProgressIndex`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询项目下各标段隧道进度指数统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | false | string | string |
| startDate | 开始日期或月份，格式：yyyy-MM-dd 或 yyyy-MM | body | false | string | string |
| endDate | 结束日期或月份，格式：yyyy-MM-dd 或 yyyy-MM | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultProjectTunnelProgressIndexVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 项目级隧道进度指数返回结果 | ProjectTunnelProgressIndexVO | ProjectTunnelProgressIndexVO |
| └─ projectId | 项目ID | string | string |
| └─ startDate | 开始日期 | string | string |
| └─ endDate | 结束日期 | string | string |
| └─ rows | 项目级展示行数据，第一行为合计 | array | ProjectTunnelProgressIndexRowVO |
| │ └─ serialNo | 序号，合计行为空 | integer(int32) | integer(int32) |
| │ └─ sectionId | 标段ID，合计行为 TOTAL | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ totalRow | 是否合计行 | boolean | boolean |
| │ └─ startedTunnelCount | 已开工隧道数量，单位：座 | integer(int64) | integer(int64) |
| │ └─ greaterThanOneCount | 进度指数 > 1.0 的隧道数量，单位：座 | integer(int64) | integer(int64) |
| │ └─ oneToZeroPointNineCount | 进度指数 1.0~0.9 的隧道数量，单位：座 | integer(int64) | integer(int64) |
| │ └─ zeroPointNineToZeroPointSevenCount | 进度指数 0.9~0.7 的隧道数量，单位：座 | integer(int64) | integer(int64) |
| │ └─ lessThanZeroPointSevenCount | 进度指数 < 0.7 的隧道数量，单位：座 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 项目级隧道进度指数返回结果
    "projectId": "", // 项目ID
    "startDate": "", // 开始日期
    "endDate": "", // 结束日期
    "rows": [ // 项目级展示行数据，第一行为合计
      {
        "serialNo": 0, // 序号，合计行为空
        "sectionId": "", // 标段ID，合计行为 TOTAL
        "sectionName": "", // 标段名称
        "totalRow": false, // 是否合计行
        "startedTunnelCount": 0, // 已开工隧道数量，单位：座
        "greaterThanOneCount": 0, // 进度指数 > 1.0 的隧道数量，单位：座
        "oneToZeroPointNineCount": 0, // 进度指数 1.0~0.9 的隧道数量，单位：座
        "zeroPointNineToZeroPointSevenCount": 0, // 进度指数 0.9~0.7 的隧道数量，单位：座
        "lessThanZeroPointSevenCount": 0 // 进度指数 < 0.7 的隧道数量，单位：座
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
