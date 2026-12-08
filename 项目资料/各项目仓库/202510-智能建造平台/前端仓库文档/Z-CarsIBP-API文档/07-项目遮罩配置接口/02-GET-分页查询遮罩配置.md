# 分页查询遮罩配置

**接口地址**：`/znjz/ibp-service/api/map/mask/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询项目遮罩配置列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| queryDTO | 项目遮罩配置查询DTO | query | true | ProjectMaskConfigQueryDTO | ProjectMaskConfigQueryDTO |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ projectId | 项目ID |  | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultProjectMaskConfigVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultProjectMaskConfigVO | PageResultProjectMaskConfigVO |
| └─ records | 数据列表 | array | ProjectMaskConfigVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ geoJsonUrl | GeoJSON文件访问URL | string | string |
| │ └─ geoJsonPath | GeoJSON文件存储路径 | string | string |
| │ └─ centerLon | 中心经度 | number | number |
| │ └─ centerLat | 中心纬度 | number | number |
| │ └─ height | 相机高度 | number | number |
| │ └─ pitch | 俯仰角 | number | number |
| │ └─ heading | 方位角 | number | number |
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

[返回目录](<../目录.md#tag-项目遮罩配置接口>)
