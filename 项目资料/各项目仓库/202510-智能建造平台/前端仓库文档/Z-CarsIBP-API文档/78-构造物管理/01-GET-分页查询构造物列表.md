# 分页查询构造物列表

**接口地址**：`/znjz/ibp-service/api/build/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询构造物列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query | 数据字典类型分页查询 | query | true | BuildingPageQuery | BuildingPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ projectId |  |  | false | integer(int64) | integer(int64) |
| └─ sectionId |  |  | false | integer(int64) | integer(int64) |
| └─ buildName |  |  | false | string | string |
| └─ buildType |  |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultBuildingInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultBuildingInfoVO | PageResultBuildingInfoVO |
| └─ records | 数据列表 | array | BuildingInfoVO |
| │ └─ id |  | integer(int64) | integer(int64) |
| │ └─ projectId |  | integer(int64) | integer(int64) |
| │ └─ sectionId |  | integer(int64) | integer(int64) |
| │ └─ buildName |  | string | string |
| │ └─ code |  | string | string |
| │ └─ buildingTypeId |  | string | string |
| │ └─ buildingInfo |  | string | string |
| │ └─ startMileage |  | string | string |
| │ └─ stopMileage |  | string | string |
| │ └─ centerDistance |  | string | string |
| │ └─ length |  | string | string |
| │ └─ buildQhType |  | string | string |
| │ └─ planOpenTime |  | string(date) | string(date) |
| │ └─ planCloseTime |  | string(date) | string(date) |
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
        "id": 0,
        "projectId": 0,
        "sectionId": 0,
        "buildName": "",
        "code": "",
        "buildingTypeId": "",
        "buildingInfo": "",
        "startMileage": "",
        "stopMileage": "",
        "centerDistance": "",
        "length": "",
        "buildQhType": "",
        "planOpenTime": "",
        "planCloseTime": ""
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

[返回目录](<../目录.md#tag-构造物管理>)
