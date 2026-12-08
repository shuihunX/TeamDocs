# 获取所有列表

**接口地址**：`/znjz/ibp-service/api/map/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：获取所有列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| types |  | body | false | array | string |
| projectId |  | body | false | integer(int64) | integer(int64) |
| sectionId |  | body | false | integer(int64) | integer(int64) |
| dataType |  | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDatalMapVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DatalMapVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ name | 名称 | string | string |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ buildId | 构造物ID | integer(int64) | integer(int64) |
| └─ line | 线 | string | string |
| └─ point | 点 | string | string |
| └─ type | 类型 | string | string |
| └─ menuId |  | integer(int64) | integer(int64) |
| └─ color | 线路颜色 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 主键ID
      "name": "", // 名称
      "projectId": 0, // 项目ID
      "sectionId": 0, // 标段ID
      "buildId": 0, // 构造物ID
      "line": "", // 线
      "point": "", // 点
      "type": "", // 类型
      "menuId": 0,
      "color": "" // 线路颜色
    }
  ]
}
```

[返回目录](<../目录.md#tag-地图点位和线路图接口>)
