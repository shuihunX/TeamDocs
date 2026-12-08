# 根据工区查询机械设备

**接口地址**：`/znjz/ibp-service/api/maintenanceDb/selectMaintenanceInfoBySiteId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据工区查询机械设备

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| areaId | 工区Id | body | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListEquipmentInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | EquipmentInfoVO |
| └─ id | 主键ID | string | string |
| └─ projectId | 项目id | integer(int64) | integer(int64) |
| └─ sectionId | 标段id | integer(int64) | integer(int64) |
| └─ equipmentType | 设备类型 | string | string |
| └─ equipmentName | 设备名称 | string | string |
| └─ equipmentModel | 设备型号 | string | string |
| └─ equipmentCode | 设备编号 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 主键ID
      "projectId": 0, // 项目id
      "sectionId": 0, // 标段id
      "equipmentType": "", // 设备类型
      "equipmentName": "", // 设备名称
      "equipmentModel": "", // 设备型号
      "equipmentCode": "" // 设备编号
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-机械管理>)
