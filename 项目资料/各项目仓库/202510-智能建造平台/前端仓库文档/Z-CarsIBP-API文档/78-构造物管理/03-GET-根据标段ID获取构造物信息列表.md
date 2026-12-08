# 根据标段ID获取构造物信息列表

**接口地址**：`/znjz/ibp-service/api/build/buildingInfoList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据标段ID获取构造物信息列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | query | true | integer(int64) | integer(int64) |
| type |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBuildingInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BuildingInfoVO |
| └─ id |  | integer(int64) | integer(int64) |
| └─ projectId |  | integer(int64) | integer(int64) |
| └─ sectionId |  | integer(int64) | integer(int64) |
| └─ buildName |  | string | string |
| └─ code |  | string | string |
| └─ buildingTypeId |  | string | string |
| └─ buildingInfo |  | string | string |
| └─ startMileage |  | string | string |
| └─ stopMileage |  | string | string |
| └─ centerDistance |  | string | string |
| └─ length |  | string | string |
| └─ buildQhType |  | string | string |
| └─ planOpenTime |  | string(date) | string(date) |
| └─ planCloseTime |  | string(date) | string(date) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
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
  ]
}
```

[返回目录](<../目录.md#tag-构造物管理>)
