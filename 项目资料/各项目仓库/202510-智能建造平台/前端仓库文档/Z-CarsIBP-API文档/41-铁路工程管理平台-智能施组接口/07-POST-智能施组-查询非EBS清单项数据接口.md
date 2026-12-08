# 智能施组-查询非EBS清单项数据接口

**接口地址**：`/znjz/ibp-service/api/outPortData/getNotEbsList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-查询非EBS清单项数据接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListNotEbsListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | NotEbsListVO |
| └─ id | 主键 ID | string | string |
| └─ projectId | 项目 ID | string | string |
| └─ sectionId | 标段 ID | string | string |
| └─ buildingTypeId | 建筑类型 ID | string | string |
| └─ buildingTypeName | 建筑类型名称 | string | string |
| └─ name | 清单名称 | string | string |
| └─ quantity | 数量 | number | number |
| └─ unit | 单位 | string | string |
| └─ price | 单价（元） | number | number |
| └─ jhAmount | 总价（元） | number | number |
| └─ bgAmount | 变更投资金额（元） | number | number |
| └─ completedAmount | 完成金额（亿元） | number | number |
| └─ completionRatio | 完成率（%） | number | number |
| └─ remark | 备注 | string | string |
| └─ createDate |  | integer(int64) | integer(int64) |
| └─ updateDate |  | integer(int64) | integer(int64) |
| └─ createBy |  | string | string |
| └─ updateBy |  | string | string |
| └─ isDeleted |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 主键 ID
      "projectId": "", // 项目 ID
      "sectionId": "", // 标段 ID
      "buildingTypeId": "", // 建筑类型 ID
      "buildingTypeName": "", // 建筑类型名称
      "name": "", // 清单名称
      "quantity": 0, // 数量
      "unit": "", // 单位
      "price": 0, // 单价（元）
      "jhAmount": 0, // 总价（元）
      "bgAmount": 0, // 变更投资金额（元）
      "completedAmount": 0, // 完成金额（亿元）
      "completionRatio": 0, // 完成率（%）
      "remark": "", // 备注
      "createDate": 0,
      "updateDate": 0,
      "createBy": "",
      "updateBy": "",
      "isDeleted": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
