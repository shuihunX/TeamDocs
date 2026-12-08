# 机械管理-设备台账列表查询接口（精简）

**接口地址**：`/znjz/ibp-service/api/maintenance/equipmentStandingBookSimple`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：机械管理-设备台账列表查询接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| limit |  | body | false | integer(int32) | integer(int32) |
| page | 查询页码 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageEquipmentStandingBookSimpleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备台账列表分页VO | PageEquipmentStandingBookSimpleVO | PageEquipmentStandingBookSimpleVO |
| └─ records | 设备台账列表 | array | EquipmentStandingBookSimpleVO |
| │ └─ id | 主键ID | string | string |
| │ └─ equipmentId | 设备ID | string | string |
| │ └─ buildId | 构筑物ID | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ equipmentType | 设备类型 | string | string |
| │ └─ equipmentName | 设备名称 | string | string |
| │ └─ equipmentModel | 设备型号 | string | string |
| │ └─ equipmentCode | 设备编号 | string | string |
| │ └─ equipmentStatus | 设备状态 | string | string |
| │ └─ isIntel | 是否为智能设备 | integer(int32) | integer(int32) |
| │ └─ isLarge | 是否为大型设备：0-否，1-是 | integer(int32) | integer(int32) |
| │ └─ manufacturer | 厂商ID | string | string |
| │ └─ manufacturerName | 厂商名称 | string | string |
| │ └─ leader | 负责人 | string | string |
| │ └─ leaderPhone | 负责人电话（加密字符串） | string | string |
| │ └─ approachTime | 进场时间 | string | string |
| │ └─ outTime | 退场时间 | string | string |
| │ └─ equipmentImage | 设备图片ID | string | string |
| │ └─ imagePath | 图片路径 | string | string |
| │ └─ codeImageId | 设备机号图片ID | string | string |
| │ └─ equipmentFunctionDes | 设备功能描述 | string | string |
| │ └─ materialId | 验收材料ID | string | string |
| │ └─ fileName | 验收文件名称 | string | string |
| │ └─ isSpecial | 特种设备标识：0-否，1-是 | integer(int32) | integer(int32) |
| │ └─ billStatus | 设备状态：0-未验收、1-验收未通过、2-已验收、3-退场中、4-已退场 | integer(int32) | integer(int32) |
| │ └─ majorKind | 专业类型 | string | string |
| │ └─ tecCase | 技术状况：一般/良好 | string | string |
| └─ current | 当前页码 | integer(int32) | integer(int32) |
| └─ size | 每页记录数 | integer(int32) | integer(int32) |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pages | 总页数 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 设备台账列表分页VO
    "records": [ // 设备台账列表
      {
        "id": "", // 主键ID
        "equipmentId": "", // 设备ID
        "buildId": "", // 构筑物ID
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "equipmentType": "", // 设备类型
        "equipmentName": "", // 设备名称
        "equipmentModel": "", // 设备型号
        "equipmentCode": "", // 设备编号
        "equipmentStatus": "", // 设备状态
        "isIntel": 0, // 是否为智能设备
        "isLarge": 0, // 是否为大型设备：0-否，1-是
        "manufacturer": "", // 厂商ID
        "manufacturerName": "", // 厂商名称
        "leader": "", // 负责人
        "leaderPhone": "", // 负责人电话（加密字符串）
        "approachTime": "", // 进场时间
        "outTime": "", // 退场时间
        "equipmentImage": "", // 设备图片ID
        "imagePath": "", // 图片路径
        "codeImageId": "", // 设备机号图片ID
        "equipmentFunctionDes": "", // 设备功能描述
        "materialId": "", // 验收材料ID
        "fileName": "", // 验收文件名称
        "isSpecial": 0, // 特种设备标识：0-否，1-是
        "billStatus": 0, // 设备状态：0-未验收、1-验收未通过、2-已验收、3-退场中、4-已退场
        "majorKind": "", // 专业类型
        "tecCase": "" // 技术状况：一般/良好
      }
    ],
    "current": 0, // 当前页码
    "size": 0, // 每页记录数
    "total": 0, // 总记录数
    "pages": 0 // 总页数
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-机械管理>)
