# 机械管理-设备维保记录查询接口

**接口地址**：`/znjz/ibp-service/api/maintenance/maintenanceList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：机械管理-设备维保记录查询接口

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
| 200 | OK | ResultPageMaintenanceDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备维保计划分页VO | PageMaintenanceDetailVO | PageMaintenanceDetailVO |
| └─ records | 数据列表 | array | MaintenanceDetailVO |
| │ └─ id | 主键ID | string | string |
| │ └─ equipmentId | 设备主键 | string | string |
| │ └─ maintenanceDate | 维保日期 | string | string |
| │ └─ maintenanceType | 维保类型 | string | string |
| │ └─ description | 维保内容 | string | string |
| │ └─ status | 状态 | string | string |
| │ └─ useflag | 使用标志：0-无效，1-有效 | integer(int32) | integer(int32) |
| │ └─ repairUser | 维保人员 | string | string |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 更新时间 | string(date-time) | string(date-time) |
| │ └─ equipmentCode | 设备编号 | string | string |
| │ └─ equipmentType | 设备类型 | string | string |
| │ └─ equipmentModel | 设备型号 | string | string |
| │ └─ manufacturerName | 设备厂商 | string | string |
| │ └─ fileName | 维保附件名称 | string | string |
| │ └─ fileId | 维保附件ID | string | string |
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
        "maintenanceDate": "", // 维保日期
        "maintenanceType": "", // 维保类型
        "description": "", // 维保内容
        "status": "", // 状态
        "useflag": 0, // 使用标志：0-无效，1-有效
        "repairUser": "", // 维保人员
        "createTime": "", // 创建时间
        "updateTime": "", // 更新时间
        "equipmentCode": "", // 设备编号
        "equipmentType": "", // 设备类型
        "equipmentModel": "", // 设备型号
        "manufacturerName": "", // 设备厂商
        "fileName": "", // 维保附件名称
        "fileId": "" // 维保附件ID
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
