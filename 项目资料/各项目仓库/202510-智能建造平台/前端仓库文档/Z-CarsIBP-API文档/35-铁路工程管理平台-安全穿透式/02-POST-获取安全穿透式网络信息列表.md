# 获取安全穿透式网络信息列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/online/information/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID和时间范围查询在线信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectIdList | 项目ID列表 | body | false | array | string |
| segmentIdList | 标段ID列表 | body | false | array | string |
| startTime | 开始时间 | body | false | string | string |
| endTime | 结束时间 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListOnlineInformationVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | OnlineInformationVo |
| └─ id | 网格ID | string | string |
| └─ gridCode | 网格编码 | string | string |
| └─ gridName | 网格名称 | string | string |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ segmentId | 标段ID | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区ID | string | string |
| └─ gqName | 工区名称 | string | string |
| └─ gridType | 网格类型 | integer(int32) | integer(int32) |
| └─ gridMajorType | 网格专业 | integer(int32) | integer(int32) |
| └─ gridMile | 网格里程 | string | string |
| └─ ajzwWorkerList | 安监专务ID列表 | array | string |
| └─ gridSafeWorkerList | 网格安全员ID列表 | array | string |
| └─ lgyWorkerList | 领工员ID列表 | array | string |
| └─ teamLeaderWorkerList | 班组长ID列表 | array | string |
| └─ siteList | 工点ID列表 | array | string |
| └─ teamList | 施工作业队伍列表 | array | TeamInfoDto |
| │ └─ gridId | 网格ID | string | string |
| │ └─ teamId | 团队ID | string | string |
| │ └─ teamName | 团队名称 | string | string |
| │ └─ workerCount | 工人数量 | integer(int32) | integer(int32) |
| │ └─ workerList | 工人列表 | array | WorkerInfoDto |
| │ │ └─ gridId | 网格ID | string | string |
| │ │ └─ teamId | 团队ID | string | string |
| │ │ └─ workerType | 工人类型 | integer(int32) | integer(int32) |
| │ │ └─ workerId | 工人ID | string | string |
| │ │ └─ workerName | 工人姓名 | string | string |
| │ │ └─ workerPhone | 工人电话 | string | string |
| │ │ └─ segmentName | 标段名称 | string | string |
| │ │ └─ gqName | 工区名称 | string | string |
| │ │ └─ departName | 部门名称 | string | string |
| │ │ └─ catNo | 证书编号 | string | string |
| └─ hsGridCoordinateList | 环水保网格坐标列表 | array | GridCoordinateDto |
| │ └─ id | 主键 ID | string | string |
| │ └─ gridId | 网格 ID | string | string |
| │ └─ projectId | 项目 ID | string | string |
| │ └─ segmentId | 标段 ID | string | string |
| │ └─ gqId | 工区 ID | string | string |
| │ └─ isCenter | 是否中心点 1-是 0-否 | integer(int32) | integer(int32) |
| │ └─ zoom | 缩放级别 | integer(int32) | integer(int32) |
| │ └─ sno | 序号 | integer(int32) | integer(int32) |
| │ └─ lng | 经度 | number | number |
| │ └─ lat | 纬度 | number | number |
| │ └─ createBy | 创建人 | string | string |
| │ └─ updateBy | 更新人 | string | string |
| │ └─ createTime | 创建时间 | string | string |
| │ └─ updateTime | 更新时间 | string | string |
| └─ urgentLinkMan | 紧急联系人 | string | string |
| └─ urgentLinkManPhone | 紧急联系人电话 | string | string |
| └─ gridStatus | 网格状态 | integer(int32) | integer(int32) |
| └─ isSafeFullTime | 网格安全员是否专职 1-是 0-否 | integer(int32) | integer(int32) |
| └─ czqk | 处置情况 | string | string |
| └─ isSafeRegularStaff | 是否安全正式员工 1-是 0-否 | integer(int32) | integer(int32) |
| └─ createBy | 创建人 | string | string |
| └─ updateBy | 更新人 | string | string |
| └─ stopUserId | 停用工单ID | string | string |
| └─ stopUserName | 停用工单人姓名 | string | string |
| └─ stopOpinion | 停用意见 | string | string |
| └─ createTime | 创建时间 | string | string |
| └─ updateTime | 更新时间 | string | string |
| └─ approvedTime | 审批时间 | string | string |
| └─ stopTime | 停用时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 网格ID
      "gridCode": "", // 网格编码
      "gridName": "", // 网格名称
      "projectId": "", // 项目ID
      "projectName": "", // 项目名称
      "segmentId": "", // 标段ID
      "segmentName": "", // 标段名称
      "gqId": "", // 工区ID
      "gqName": "", // 工区名称
      "gridType": 0, // 网格类型
      "gridMajorType": 0, // 网格专业
      "gridMile": "", // 网格里程
      "ajzwWorkerList": [ // 安监专务ID列表
        ""
      ],
      "gridSafeWorkerList": [ // 网格安全员ID列表
        ""
      ],
      "lgyWorkerList": [ // 领工员ID列表
        ""
      ],
      "teamLeaderWorkerList": [ // 班组长ID列表
        ""
      ],
      "siteList": [ // 工点ID列表
        ""
      ],
      "teamList": [ // 施工作业队伍列表
        {
          "gridId": "", // 网格ID
          "teamId": "", // 团队ID
          "teamName": "", // 团队名称
          "workerCount": 0, // 工人数量
          "workerList": [ // 工人列表
            {
              "gridId": "", // 网格ID
              "teamId": "", // 团队ID
              "workerType": 0, // 工人类型
              "workerId": "", // 工人ID
              "workerName": "", // 工人姓名
              "workerPhone": "", // 工人电话
              "segmentName": "", // 标段名称
              "gqName": "", // 工区名称
              "departName": "", // 部门名称
              "catNo": "" // 证书编号
            }
          ]
        }
      ],
      "hsGridCoordinateList": [ // 环水保网格坐标列表
        {
          "id": "", // 主键 ID
          "gridId": "", // 网格 ID
          "projectId": "", // 项目 ID
          "segmentId": "", // 标段 ID
          "gqId": "", // 工区 ID
          "isCenter": 0, // 是否中心点 1-是 0-否
          "zoom": 0, // 缩放级别
          "sno": 0, // 序号
          "lng": 0, // 经度
          "lat": 0, // 纬度
          "createBy": "", // 创建人
          "updateBy": "", // 更新人
          "createTime": "", // 创建时间
          "updateTime": "" // 更新时间
        }
      ],
      "urgentLinkMan": "", // 紧急联系人
      "urgentLinkManPhone": "", // 紧急联系人电话
      "gridStatus": 0, // 网格状态
      "isSafeFullTime": 0, // 网格安全员是否专职 1-是 0-否
      "czqk": "", // 处置情况
      "isSafeRegularStaff": 0, // 是否安全正式员工 1-是 0-否
      "createBy": "", // 创建人
      "updateBy": "", // 更新人
      "stopUserId": "", // 停用工单ID
      "stopUserName": "", // 停用工单人姓名
      "stopOpinion": "", // 停用意见
      "createTime": "", // 创建时间
      "updateTime": "", // 更新时间
      "approvedTime": "", // 审批时间
      "stopTime": "" // 停用时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
