# 获取标段的项目组织信息

**接口地址**：`/znjz/ibp-service/api/bp/section/ByOrgList/{sectionId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段的项目组织信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListCarsOrganizationVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | CarsOrganizationVO |
| └─ proorgid | 组织机构ID | string | string |
| └─ proorgname | 组织机构名称 | string | string |
| └─ grade | 等级/层级 | string | string |
| └─ isleaf | 是否为叶子节点：0-否，1-是 | string | string |
| └─ nameabbr | 名称简称/缩写 | string | string |
| └─ priority | 优先级/排序权重 | integer(int32) | integer(int32) |
| └─ pianquId | 片区ID | string | string |
| └─ isroot | 是否为根节点：0-否，1-是 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "proorgid": "", // 组织机构ID
      "proorgname": "", // 组织机构名称
      "grade": "", // 等级/层级
      "isleaf": "", // 是否为叶子节点：0-否，1-是
      "nameabbr": "", // 名称简称/缩写
      "priority": 0, // 优先级/排序权重
      "pianquId": "", // 片区ID
      "isroot": 1 // 是否为根节点：0-否，1-是
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
