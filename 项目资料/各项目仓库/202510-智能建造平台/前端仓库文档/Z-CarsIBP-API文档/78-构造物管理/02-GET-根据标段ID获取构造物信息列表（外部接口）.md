# 根据标段ID获取构造物信息列表（外部接口）

**接口地址**：`/znjz/ibp-service/api/build/externalBuildList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据标段ID获取构造物信息列表（外部接口）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | query | true | integer(int64) | integer(int64) |
| type |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListExternalBuildVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ExternalBuildVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ buildId | 构造物ID | integer(int64) | integer(int64) |
| └─ buildName | 构造物名称 | string | string |
| └─ buildType | 构造物类型 | string | string |
| └─ buildCode | 构造物编码 | string | string |
| └─ startMile | 构造物开始里程 | string | string |
| └─ stopMile | 构造物结束里程 | string | string |
| └─ centerMile | 构造物中心距离 | string | string |
| └─ length | 构造物长度 | string | string |
| └─ planOpenTime | 计划开始时间 | string(date) | string(date) |
| └─ planCloseTime | 计划结束时间 | string(date) | string(date) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "", // 创建时间
      "updateTime": "", // 修改时间
      "sectionId": 0, // 标段ID
      "buildId": 0, // 构造物ID
      "buildName": "", // 构造物名称
      "buildType": "", // 构造物类型
      "buildCode": "", // 构造物编码
      "startMile": "", // 构造物开始里程
      "stopMile": "", // 构造物结束里程
      "centerMile": "", // 构造物中心距离
      "length": "", // 构造物长度
      "planOpenTime": "", // 计划开始时间
      "planCloseTime": "" // 计划结束时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-构造物管理>)
