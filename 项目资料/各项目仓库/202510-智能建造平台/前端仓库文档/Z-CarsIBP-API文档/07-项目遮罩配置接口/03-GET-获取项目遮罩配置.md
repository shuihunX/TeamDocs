# 获取项目遮罩配置

**接口地址**：`/znjz/ibp-service/api/map/mask/get/{projectId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID获取项目遮罩配置

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultProjectMaskConfigVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 项目遮罩配置VO | ProjectMaskConfigVO | ProjectMaskConfigVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ geoJsonUrl | GeoJSON文件访问URL | string | string |
| └─ geoJsonPath | GeoJSON文件存储路径 | string | string |
| └─ centerLon | 中心经度 | number | number |
| └─ centerLat | 中心纬度 | number | number |
| └─ height | 相机高度 | number | number |
| └─ pitch | 俯仰角 | number | number |
| └─ heading | 方位角 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 项目遮罩配置VO
    "id": 0, // 主键ID
    "projectId": 0, // 项目ID
    "geoJsonUrl": "", // GeoJSON文件访问URL
    "geoJsonPath": "", // GeoJSON文件存储路径
    "centerLon": 0, // 中心经度
    "centerLat": 0, // 中心纬度
    "height": 0, // 相机高度
    "pitch": 0, // 俯仰角
    "heading": 0 // 方位角
  }
}
```

[返回目录](<../目录.md#tag-项目遮罩配置接口>)
