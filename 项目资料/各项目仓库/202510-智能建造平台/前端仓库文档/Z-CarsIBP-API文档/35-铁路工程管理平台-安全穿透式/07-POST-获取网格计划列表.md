# 获取网格计划列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/grid/plan/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据查询参数获取网格计划数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| gridId | 网络ID | body | false | string | string |
| gridPlanDate | 网格计划日期 yyyy-MM-dd | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultGridPlanVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 网格计划VO | GridPlanVo | GridPlanVo |
| └─ id | 主键ID | string | string |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ segmentId | 标段ID | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区ID | string | string |
| └─ gqName | 工区名称 | string | string |
| └─ gridId | 网格ID | string | string |
| └─ gridName | 网格名称 | string | string |
| └─ workContent | 工作内容 | string | string |
| └─ gridPlanDate | 网格计划日期 | string | string |
| └─ ajzwWorkerId | 安监专务ID | string | string |
| └─ ajzwWorkerName | 安监专务名称 | string | string |
| └─ aqyWorkerId | 安全员ID | string | string |
| └─ aqyWorkerName | 安全员名称 | string | string |
| └─ teamName | 施工班组 | string | string |
| └─ inventoryName | 关键施工作业清单 | string | string |
| └─ machineNum | 大型作业机械 | integer(int32) | integer(int32) |
| └─ gridSupervisionProgressVos | 网格安全员监督进度 | array | GridSupervisionProgressVo |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ constructionTime | 施工时间 1.白班, 2.夜班 | integer(int32) | integer(int32) |
| │ └─ gridPlanId | 网格监督计划ID | string | string |
| │ └─ gridPlanNo | 监督计划编号 | string | string |
| │ └─ constructionPlanId | 网格施工计划ID | string | string |
| │ └─ constructionPlanNo | 网格施工计划编号 | string | string |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ segmentId | 标段ID | integer(int64) | integer(int64) |
| │ └─ segmentName | 标段名称 | string | string |
| │ └─ gqId | 工区ID | string | string |
| │ └─ gqName | 工区名称 | string | string |
| │ └─ constructionId | 施工单位ID | integer(int64) | integer(int64) |
| │ └─ constructionName | 施工单位名称 | string | string |
| │ └─ workerId | 用户ID | integer(int64) | integer(int64) |
| │ └─ workerName | 用户名称 | string | string |
| │ └─ supervisionDate | 监督日期 | string(date) | string(date) |
| │ └─ gridNumber | 网格数量 | integer(int32) | integer(int32) |
| │ └─ gridName | 网格名称 | string | string |
| │ └─ gridId | 网格ID | string | string |
| │ └─ content | 作业内容 | string | string |
| │ └─ checkTime | 到场时间 | string(date-time) | string(date-time) |
| │ └─ notes | 备注 | string | string |
| │ └─ type | 类型：0班前 1班中 2班后 | integer(int32) | integer(int32) |
| │ └─ imageUrl | 图片地址 | string | string |
| │ └─ inspectType | 0网格安全 1安监专务 | integer(int32) | integer(int32) |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ createBy | 创建人 | integer(int64) | integer(int64) |
| │ └─ updateBy | 更新人 | integer(int64) | integer(int64) |
| │ └─ updateTime | 更新时间 | string(date-time) | string(date-time) |
| │ └─ version | 版本号 | integer(int32) | integer(int32) |
| │ └─ startTime | 在场时间段开始时间 | string | string |
| │ └─ endTime | 在场时间段结束时间 | string | string |
| └─ classBeforeTalkVos | 班前讲话列表 | array | ClassBeforeTalkVo |
| │ └─ id | 主键ID | string | string |
| │ └─ teamId | 班组ID | string | string |
| │ └─ teamName | 班组名称 | string | string |
| │ └─ workerId | 工人ID | string | string |
| │ └─ workerName | 工人名称 | string | string |
| │ └─ workerPost | 工人岗位 | string | string |
| │ └─ speakStartTime | 讲话开始时间 | string | string |
| │ └─ speakEndTime | 讲话结束时间 | string | string |
| └─ keyWorkSgDetailVos | 关键施工作业安全条件确认 | array | KeyWorkSgDetailVo |
| │ └─ id | 主键ID | string | string |
| │ └─ keyWorkId | 关键工序ID | integer(int32) | integer(int32) |
| │ └─ keyWorkName | 关键工序名称 | string | string |
| │ └─ workerId | 工人ID | string | string |
| │ └─ workerName | 工人名称 | string | string |
| │ └─ workerPsot | 工人岗位 | string | string |
| │ └─ checkTime | 检查时间 | string | string |
| └─ keyWorkMachineryCheckVos | 作业机械检查 | array | KeyWorkMachineryCheckVo |
| │ └─ id | id | integer(int64) | integer(int64) |
| │ └─ machineryTypeName | 机械类型 | string | string |
| │ └─ machineryModel | 机械型号 | string | string |
| │ └─ machineryCode | 机械编号 | string | string |
| └─ keyWorkFollowClassVos | 关键施工作业跟班 | array | KeyWorkFollowClassVo |
| │ └─ id | 主键ID | string | string |
| │ └─ keyWorkId | 关键工序ID | integer(int32) | integer(int32) |
| │ └─ keyWorkName | 关键工序名称 | string | string |
| │ └─ workerId | 工人ID | string | string |
| │ └─ workerName | 工人名称 | string | string |
| │ └─ workerPost | 工人岗位 | string | string |
| │ └─ checkTime | 检查时间 | string | string |
| │ └─ otherLeader | 其他领导 | array | string |
| └─ classAfterSummaryVos | 班后总结列表 | array | ClassAfterSummaryVo |
| │ └─ id | 主键ID | string | string |
| │ └─ teamId | 班组ID | string | string |
| │ └─ teamName | 班组名称 | string | string |
| │ └─ workerId | 工人ID | string | string |
| │ └─ workerName | 工人名称 | string | string |
| │ └─ workerPost | 工人岗位 | string | string |
| │ └─ summaryTime | 总结时间 | string | string |
| │ └─ workContent | 工作内容 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 网格计划VO
    "id": "", // 主键ID
    "projectId": "", // 项目ID
    "projectName": "", // 项目名称
    "segmentId": "", // 标段ID
    "segmentName": "", // 标段名称
    "gqId": "", // 工区ID
    "gqName": "", // 工区名称
    "gridId": "", // 网格ID
    "gridName": "", // 网格名称
    "workContent": "", // 工作内容
    "gridPlanDate": "", // 网格计划日期
    "ajzwWorkerId": "", // 安监专务ID
    "ajzwWorkerName": "", // 安监专务名称
    "aqyWorkerId": "", // 安全员ID
    "aqyWorkerName": "", // 安全员名称
    "teamName": "", // 施工班组
    "inventoryName": "", // 关键施工作业清单
    "machineNum": 0, // 大型作业机械
    "gridSupervisionProgressVos": [ // 网格安全员监督进度
      {
        "id": 0, // 主键ID
        "constructionTime": 0, // 施工时间 1.白班, 2.夜班
        "gridPlanId": "", // 网格监督计划ID
        "gridPlanNo": "", // 监督计划编号
        "constructionPlanId": "", // 网格施工计划ID
        "constructionPlanNo": "", // 网格施工计划编号
        "projectId": 0, // 项目ID
        "projectName": "", // 项目名称
        "segmentId": 0, // 标段ID
        "segmentName": "", // 标段名称
        "gqId": "", // 工区ID
        "gqName": "", // 工区名称
        "constructionId": 0, // 施工单位ID
        "constructionName": "", // 施工单位名称
        "workerId": 0, // 用户ID
        "workerName": "", // 用户名称
        "supervisionDate": "", // 监督日期
        "gridNumber": 0, // 网格数量
        "gridName": "", // 网格名称
        "gridId": "", // 网格ID
        "content": "", // 作业内容
        "checkTime": "", // 到场时间
        "notes": "", // 备注
        "type": 0, // 类型：0班前 1班中 2班后
        "imageUrl": "", // 图片地址
        "inspectType": 0, // 0网格安全 1安监专务
        "createTime": "", // 创建时间
        "createBy": 0, // 创建人
        "updateBy": 0, // 更新人
        "updateTime": "", // 更新时间
        "version": 0, // 版本号
        "startTime": "", // 在场时间段开始时间
        "endTime": "" // 在场时间段结束时间
      }
    ],
    "classBeforeTalkVos": [ // 班前讲话列表
      {
        "id": "", // 主键ID
        "teamId": "", // 班组ID
        "teamName": "", // 班组名称
        "workerId": "", // 工人ID
        "workerName": "", // 工人名称
        "workerPost": "", // 工人岗位
        "speakStartTime": "", // 讲话开始时间
        "speakEndTime": "" // 讲话结束时间
      }
    ],
    "keyWorkSgDetailVos": [ // 关键施工作业安全条件确认
      {
        "id": "", // 主键ID
        "keyWorkId": 0, // 关键工序ID
        "keyWorkName": "", // 关键工序名称
        "workerId": "", // 工人ID
        "workerName": "", // 工人名称
        "workerPsot": "", // 工人岗位
        "checkTime": "" // 检查时间
      }
    ],
    "keyWorkMachineryCheckVos": [ // 作业机械检查
      {
        "id": 0, // id
        "machineryTypeName": "", // 机械类型
        "machineryModel": "", // 机械型号
        "machineryCode": "" // 机械编号
      }
    ],
    "keyWorkFollowClassVos": [ // 关键施工作业跟班
      {
        "id": "", // 主键ID
        "keyWorkId": 0, // 关键工序ID
        "keyWorkName": "", // 关键工序名称
        "workerId": "", // 工人ID
        "workerName": "", // 工人名称
        "workerPost": "", // 工人岗位
        "checkTime": "", // 检查时间
        "otherLeader": [ // 其他领导
          ""
        ]
      }
    ],
    "classAfterSummaryVos": [ // 班后总结列表
      {
        "id": "", // 主键ID
        "teamId": "", // 班组ID
        "teamName": "", // 班组名称
        "workerId": "", // 工人ID
        "workerName": "", // 工人名称
        "workerPost": "", // 工人岗位
        "summaryTime": "", // 总结时间
        "workContent": "" // 工作内容
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
