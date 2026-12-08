# 获取项目列表

**接口地址**：`/znjz/ibp-service/api/project/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目列表

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProjectInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProjectInfoVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ type | 项目类型 | string | string |
| └─ typeName | 项目类型名称 | string | string |
| └─ proConstructionNatureId | 项目建设性质主键 | string | string |
| └─ proConstructionNatureName | 项目建设性质名称 | string | string |
| └─ prophaseId | 项目阶段主键 | string | string |
| └─ prophaseName | 项目阶段名称 | string | string |
| └─ projectShortName | 项目简称 | string | string |
| └─ startMile | 开始里程 | string | string |
| └─ endMile | 结束里程 | string | string |
| └─ description | 描述 | string | string |
| └─ code | 项目编码 | string | string |
| └─ isProjectShow | 项目是否显示状态 | integer(int32) | integer(int32) |
| └─ isExternalLink | 是否调外部链接 | integer(int32) | integer(int32) |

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
      "id": 0, // ID
      "projectName": "", // 项目名称
      "type": "", // 项目类型
      "typeName": "", // 项目类型名称
      "proConstructionNatureId": "", // 项目建设性质主键
      "proConstructionNatureName": "", // 项目建设性质名称
      "prophaseId": "", // 项目阶段主键
      "prophaseName": "", // 项目阶段名称
      "projectShortName": "", // 项目简称
      "startMile": "", // 开始里程
      "endMile": "", // 结束里程
      "description": "", // 描述
      "code": "", // 项目编码
      "isProjectShow": 0, // 项目是否显示状态
      "isExternalLink": 0 // 是否调外部链接
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目管理>)
