# 获取标段列表(对外接口)

**接口地址**：`/znjz/ibp-service/api/section`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段列表(对外接口)

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SectionVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ sectionCode | 标段编码 | string | string |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ startMile | 开始里程 | string | string |
| └─ endMile | 结束里程 | string | string |
| └─ centerMile | 中心里程 | string | string |
| └─ length | 标段长度 | string | string |
| └─ constructionUnit | 建设单位 | string | string |
| └─ supervisingUnit | 监理单位 | string | string |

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
      "sectionName": "", // 标段名称
      "sectionCode": "", // 标段编码
      "projectId": 0, // 项目ID
      "projectName": "", // 项目名称
      "startMile": "", // 开始里程
      "endMile": "", // 结束里程
      "centerMile": "", // 中心里程
      "length": "", // 标段长度
      "constructionUnit": "", // 建设单位
      "supervisingUnit": "" // 监理单位
    }
  ]
}
```

[返回目录](<../目录.md#tag-标段管理>)
