# 根据标段查询工区列表

**接口地址**：`/znjz/ibp-service/api/workArea/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据标段查询工区列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionIds |  | query | false | array | integer(int64) |
| containercategoryId |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWorkAreaVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WorkAreaVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | ID | integer(int64) | integer(int64) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ areaName | 区域名称 | string | string |
| └─ code | 区域编码 | string | string |
| └─ containercategoryId | 工区类型ID | string | string |
| └─ containercategory | 工区类型名称 | string | string |
| └─ startMileage | 起始里程 | string | string |
| └─ stopMileage | 终止里程 | string | string |
| └─ centerDistance | 中心距离 | string | string |
| └─ length | 长度 | string | string |
| └─ description | 描述信息 | string | string |
| └─ isLeaf | 是否叶节点(0否 1是) | boolean | boolean |
| └─ departmentId | 组织ID | integer(int64) | integer(int64) |
| └─ priority | 优先级 | integer(int32) | integer(int32) |
| └─ parentId | 父级ID | integer(int64) | integer(int64) |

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
      "projectId": 0, // 项目ID
      "projectName": "", // 项目名称
      "sectionId": 0, // 标段ID
      "sectionName": "", // 标段名称
      "areaName": "", // 区域名称
      "code": "", // 区域编码
      "containercategoryId": "", // 工区类型ID
      "containercategory": "", // 工区类型名称
      "startMileage": "", // 起始里程
      "stopMileage": "", // 终止里程
      "centerDistance": "", // 中心距离
      "length": "", // 长度
      "description": "", // 描述信息
      "isLeaf": false, // 是否叶节点(0否 1是)
      "departmentId": 0, // 组织ID
      "priority": 0, // 优先级
      "parentId": 0 // 父级ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-工区管理>)
