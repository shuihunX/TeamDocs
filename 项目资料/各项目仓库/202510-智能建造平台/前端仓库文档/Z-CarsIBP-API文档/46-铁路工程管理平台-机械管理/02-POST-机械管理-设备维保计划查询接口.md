# 机械管理-设备维保计划查询接口

**接口地址**：`/znjz/ibp-service/api/maintenance/maintenancePlanList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：机械管理-设备维保计划查询接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| limit | 查询参数 | body | false | integer(int32) | integer(int32) |
| page | 查询参数 | body | false | integer(int32) | integer(int32) |
| data |  | body | false | DataInfo | DataInfo |
| └─ nodeId | 节点id (项目id/标段id/构筑物id/工点id) |  | false | string | string |
| └─ nodeType | 节点类型(3-按项目查询，301-按标段查询,401-按构筑物查询，50-按工点 查询) |  | false | integer(int32) | integer(int32) |
| └─ sectionIds | 标段主键串 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageMaintenancePlanVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备维保计划分页VO | PageMaintenancePlanVO | PageMaintenancePlanVO |
| └─ records | 数据列表 | array | MaintenancePlanVO |
| │ └─ id | 主键ID | string | string |
| │ └─ equipmentId | 设备主键 | string | string |
| │ └─ maintenanceType | 维保类型 | string | string |
| │ └─ manageUser | 管理人员 | string | string |
| │ └─ tel | 联系方式（加密字符串） | string | string |
| │ └─ maintenanceStatus | 维保状态：0-正常，1-即将保养，2-保养逾期 | integer(int32) | integer(int32) |
| │ └─ maintenanceStatusDesc | 维保状态描述 | string | string |
| │ └─ lastMaintenanceDate | 上次维保日期 | string | string |
| │ └─ planMaintenanceDate | 计划维保日期 | string | string |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 更新时间 | string(date-time) | string(date-time) |
| │ └─ equipmentCode | 设备编号 | string | string |
| │ └─ equipmentType | 设备类型 | string | string |
| │ └─ equipmentModel | 设备型号 | string | string |
| │ └─ manufacturerName | 设备厂商 | string | string |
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
  "data": { // 设备维保计划分页VO
    "records": [ // 数据列表
      {
        "id": "", // 主键ID
        "equipmentId": "", // 设备主键
        "maintenanceType": "", // 维保类型
        "manageUser": "", // 管理人员
        "tel": "", // 联系方式（加密字符串）
        "maintenanceStatus": 0, // 维保状态：0-正常，1-即将保养，2-保养逾期
        "maintenanceStatusDesc": "", // 维保状态描述
        "lastMaintenanceDate": "", // 上次维保日期
        "planMaintenanceDate": "", // 计划维保日期
        "createTime": "", // 创建时间
        "updateTime": "", // 更新时间
        "equipmentCode": "", // 设备编号
        "equipmentType": "", // 设备类型
        "equipmentModel": "", // 设备型号
        "manufacturerName": "" // 设备厂商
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
