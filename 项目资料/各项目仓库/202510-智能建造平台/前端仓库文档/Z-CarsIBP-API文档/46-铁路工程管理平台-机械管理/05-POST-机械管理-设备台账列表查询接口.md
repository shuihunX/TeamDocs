# 机械管理-设备台账列表查询接口

**接口地址**：`/znjz/ibp-service/api/maintenance/equipmentStandingBook`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：机械管理-设备台账列表查询接口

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
| 200 | OK | ResultPageEquipmentStandingBookVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备台账列表分页VO | PageEquipmentStandingBookVO | PageEquipmentStandingBookVO |
| └─ records | 设备台账列表 | array | EquipmentStandingBookVO |
| │ └─ id | 主键ID | string | string |
| │ └─ gmtCreate | 创建时间 | string(date-time) | string(date-time) |
| │ └─ gmtModified | 修改时间 | string(date-time) | string(date-time) |
| │ └─ isDeleted | 删除标志：0-未删除，1-已删除 | integer(int32) | integer(int32) |
| │ └─ userId | 用户ID | string | string |
| │ └─ userName | 用户名称 | string | string |
| │ └─ updateUserId | 更新用户ID | string | string |
| │ └─ auditUserId | 审核用户ID | string | string |
| │ └─ auditName | 审核用户姓名 | string | string |
| │ └─ auditTime | 审核时间 | string | string |
| │ └─ auditStatus | 审核状态 | string | string |
| │ └─ projectinfoid | 项目ID | string | string |
| │ └─ projectinfoName | 项目名称 | string | string |
| │ └─ projectsectionid | 标段ID | string | string |
| │ └─ projectsectionName | 标段名称 | string | string |
| │ └─ projectsiteName | 工点名称 | string | string |
| │ └─ equipmentType | 设备类型 | string | string |
| │ └─ equipmentName | 设备名称 | string | string |
| │ └─ equipmentModel | 设备型号 | string | string |
| │ └─ equipmentCode | 设备编号 | string | string |
| │ └─ equipmentStatus | 设备状态 | string | string |
| │ └─ equipmentMold | 设备模具 | string | string |
| │ └─ equipmentWorkLine | 设备产线 | string | string |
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
| │ └─ opinion | 验收意见 | string | string |
| │ └─ acceptor | 验收人 | string | string |
| │ └─ majorKind | 专业类型 | string | string |
| │ └─ tecCase | 技术状况：一般/良好 | string | string |
| │ └─ currentProject | 当前项目 | string | string |
| │ └─ siteNumber | 工点数量 | integer(int32) | integer(int32) |
| │ └─ num | 设备数量 | integer(int32) | integer(int32) |
| │ └─ startDate | 起始日期 | string | string |
| │ └─ endDate | 结束日期 | string | string |
| │ └─ issueDate | 发证日期 | string | string |
| │ └─ validDate | 有效期 | string | string |
| │ └─ equipmentSiteList | 设备绑定工点列表 | array | EquipmentSite |
| │ │ └─ id | 主键ID | string | string |
| │ │ └─ equipmentid | 设备ID | string | string |
| │ │ └─ buildid | 构筑物ID | string | string |
| │ │ └─ siteid | 工点ID | string | string |
| │ │ └─ name | 工点名称 | string | string |
| │ │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ │ └─ userId | 用户ID | string | string |
| │ │ └─ updateTime | 更新时间 | string(date-time) | string(date-time) |
| │ │ └─ updateUserId | 更新用户ID | string | string |
| │ │ └─ useflag | 使用标志 | integer(int32) | integer(int32) |
| │ └─ equipmentAreaList | 设备绑定工区列表 | array | EquipmentArea |
| │ │ └─ id | 主键ID | string | string |
| │ │ └─ equipmentId | 设备ID | string | string |
| │ │ └─ areaId | 工区ID | string | string |
| │ │ └─ areaName | 工区名称 | string | string |
| │ │ └─ useflag | 使用标志：0-无效，1-有效 | integer(int32) | integer(int32) |
| │ │ └─ createtime | 创建时间 | string | string |
| │ └─ nodeList | 节点列表 | array | object |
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
        "gmtCreate": "", // 创建时间
        "gmtModified": "", // 修改时间
        "isDeleted": 0, // 删除标志：0-未删除，1-已删除
        "userId": "", // 用户ID
        "userName": "", // 用户名称
        "updateUserId": "", // 更新用户ID
        "auditUserId": "", // 审核用户ID
        "auditName": "", // 审核用户姓名
        "auditTime": "", // 审核时间
        "auditStatus": "", // 审核状态
        "projectinfoid": "", // 项目ID
        "projectinfoName": "", // 项目名称
        "projectsectionid": "", // 标段ID
        "projectsectionName": "", // 标段名称
        "projectsiteName": "", // 工点名称
        "equipmentType": "", // 设备类型
        "equipmentName": "", // 设备名称
        "equipmentModel": "", // 设备型号
        "equipmentCode": "", // 设备编号
        "equipmentStatus": "", // 设备状态
        "equipmentMold": "", // 设备模具
        "equipmentWorkLine": "", // 设备产线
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
        "opinion": "", // 验收意见
        "acceptor": "", // 验收人
        "majorKind": "", // 专业类型
        "tecCase": "", // 技术状况：一般/良好
        "currentProject": "", // 当前项目
        "siteNumber": 0, // 工点数量
        "num": 0, // 设备数量
        "startDate": "", // 起始日期
        "endDate": "", // 结束日期
        "issueDate": "", // 发证日期
        "validDate": "", // 有效期
        "equipmentSiteList": [ // 设备绑定工点列表
          {
            "id": "", // 主键ID
            "equipmentid": "", // 设备ID
            "buildid": "", // 构筑物ID
            "siteid": "", // 工点ID
            "name": "", // 工点名称
            "createTime": "", // 创建时间
            "userId": "", // 用户ID
            "updateTime": "", // 更新时间
            "updateUserId": "", // 更新用户ID
            "useflag": 0 // 使用标志
          }
        ],
        "equipmentAreaList": [ // 设备绑定工区列表
          {
            "id": "", // 主键ID
            "equipmentId": "", // 设备ID
            "areaId": "", // 工区ID
            "areaName": "", // 工区名称
            "useflag": 0, // 使用标志：0-无效，1-有效
            "createtime": "" // 创建时间
          }
        ],
        "nodeList": [ // 节点列表
          ""
        ]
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
