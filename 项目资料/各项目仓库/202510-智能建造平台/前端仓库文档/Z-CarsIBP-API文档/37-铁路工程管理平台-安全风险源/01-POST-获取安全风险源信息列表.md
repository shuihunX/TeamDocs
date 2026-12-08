# 获取安全风险源信息列表

**接口地址**：`/znjz/ibp-service/api/safeRisk/getSafeRiskList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目 ID、标段 ID、工点 ID 等条件查询安全风险源信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionStrIdList | 标段Id | body | false | array | string |
| projectStrIdList | 项目Id | body | false | array | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpSafeRiskVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpSafeRiskVo |
| └─ id | 风险源 ID | integer(int64) | integer(int64) |
| └─ itemId | 项目 ID | integer(int32) | integer(int32) |
| └─ sectionId | 标段 ID | integer(int32) | integer(int32) |
| └─ projectSiteId | 工点 ID | integer(int32) | integer(int32) |
| └─ projectSiteName | 工点名称 | string | string |
| └─ projectSiteMajor | 工点专业 | string | string |
| └─ ebsId | EBS ID | object | object |
| └─ constructionPart | 施工部位 | string | string |
| └─ constructionUnit | 施工单位 | string | string |
| └─ supervisingUnit | 监理单位 | string | string |
| └─ riskGrade | 风险等级 | string | string |
| └─ riskType | 风险类型 | string | string |
| └─ constructionContent | 施工内容 | string | string |
| └─ riskDescription | 风险描述 | string | string |
| └─ predictOccurrenceTime | 预计发生时间 | string | string |
| └─ startEffectMile | 起始影响里程 | string | string |
| └─ endEffectMile | 结束影响里程 | string | string |
| └─ currentMile | 当前里程 | string | string |
| └─ controlMeasure | 控制措施 | string | string |
| └─ projectPlanId | 项目方案 ID | object | object |
| └─ technicalMeasure | 技术措施 | string | string |
| └─ riskName | 风险名称 | string | string |
| └─ startDate | 开始日期 | string | string |
| └─ state | 状态 | object | object |
| └─ closeDescribe | 关闭描述 | object | object |
| └─ headStatus | 头状态 | integer(int32) | integer(int32) |
| └─ auditStatus | 审核状态 | integer(int32) | integer(int32) |
| └─ auditUnit | 审核单位 | integer(int32) | integer(int32) |
| └─ auditType | 审核类型 | integer(int32) | integer(int32) |
| └─ createUser | 创建人 | string | string |
| └─ createUserId | 创建人 ID | integer(int32) | integer(int32) |
| └─ createTime | 创建时间 | string | string |
| └─ modifyUser | 修改人 | string | string |
| └─ modifyUserId | 修改人 ID | integer(int32) | integer(int32) |
| └─ modifyTime | 修改时间 | string | string |
| └─ itemName | 项目名称 | string | string |
| └─ projectStrId | 项目字符串 ID | string | string |
| └─ sectionStrId | 标段字符串 ID | string | string |
| └─ siteStrId | 工点字符串 ID | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ sectionOrder | 标段序号 | integer(int32) | integer(int32) |
| └─ distributionItem | 分布项目 | object | object |
| └─ finishstate | 完成状态 | object | object |
| └─ ebsstartdate | EBS 开始日期 | object | object |
| └─ ebsfinishdate | EBS 结束日期 | object | object |
| └─ riskNum | 风险编号 | string | string |
| └─ riskGradeName | 风险等级名称 | string | string |
| └─ riskGradeOrder | 风险等级排序 | integer(int32) | integer(int32) |
| └─ riskTypeName | 风险类型名称 | string | string |
| └─ auditStatusName | 审核状态名称 | string | string |
| └─ riskState | 风险状态 | string | string |
| └─ riskStateName | 风险状态名称 | string | string |
| └─ riskStateOrder | 风险状态排序 | integer(int32) | integer(int32) |
| └─ operateContent | 操作内容 | string | string |
| └─ riskDescriptionName | 风险描述名称 | string | string |
| └─ nextPersons | 下一步人员 | string | string |
| └─ constructionPersons | 施工人员 | string | string |
| └─ supervisingPersons | 监理人员 | string | string |
| └─ headingPersons | -heading 人员 | string | string |
| └─ buildingPersons | 建筑人员 | string | string |
| └─ responsePersonList | 响应人员列表 | string | string |
| └─ userId | 用户 ID | string | string |
| └─ operatorIds | 操作员 ID 列表 | string | string |
| └─ addType | 添加类型 | string | string |
| └─ planStatus | 计划状态 | string | string |
| └─ riskPlanId | 风险计划 ID | object | object |
| └─ manageFileName | 管理文件名称 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 风险源 ID
      "itemId": 0, // 项目 ID
      "sectionId": 0, // 标段 ID
      "projectSiteId": 0, // 工点 ID
      "projectSiteName": "", // 工点名称
      "projectSiteMajor": "", // 工点专业
      "ebsId": "", // EBS ID
      "constructionPart": "", // 施工部位
      "constructionUnit": "", // 施工单位
      "supervisingUnit": "", // 监理单位
      "riskGrade": "", // 风险等级
      "riskType": "", // 风险类型
      "constructionContent": "", // 施工内容
      "riskDescription": "", // 风险描述
      "predictOccurrenceTime": "", // 预计发生时间
      "startEffectMile": "", // 起始影响里程
      "endEffectMile": "", // 结束影响里程
      "currentMile": "", // 当前里程
      "controlMeasure": "", // 控制措施
      "projectPlanId": "", // 项目方案 ID
      "technicalMeasure": "", // 技术措施
      "riskName": "", // 风险名称
      "startDate": "", // 开始日期
      "state": "", // 状态
      "closeDescribe": "", // 关闭描述
      "headStatus": 0, // 头状态
      "auditStatus": 0, // 审核状态
      "auditUnit": 0, // 审核单位
      "auditType": 0, // 审核类型
      "createUser": "", // 创建人
      "createUserId": 0, // 创建人 ID
      "createTime": "", // 创建时间
      "modifyUser": "", // 修改人
      "modifyUserId": 0, // 修改人 ID
      "modifyTime": "", // 修改时间
      "itemName": "", // 项目名称
      "projectStrId": "", // 项目字符串 ID
      "sectionStrId": "", // 标段字符串 ID
      "siteStrId": "", // 工点字符串 ID
      "sectionName": "", // 标段名称
      "sectionOrder": 0, // 标段序号
      "distributionItem": "", // 分布项目
      "finishstate": "", // 完成状态
      "ebsstartdate": "", // EBS 开始日期
      "ebsfinishdate": "", // EBS 结束日期
      "riskNum": "", // 风险编号
      "riskGradeName": "", // 风险等级名称
      "riskGradeOrder": 0, // 风险等级排序
      "riskTypeName": "", // 风险类型名称
      "auditStatusName": "", // 审核状态名称
      "riskState": "", // 风险状态
      "riskStateName": "", // 风险状态名称
      "riskStateOrder": 0, // 风险状态排序
      "operateContent": "", // 操作内容
      "riskDescriptionName": "", // 风险描述名称
      "nextPersons": "", // 下一步人员
      "constructionPersons": "", // 施工人员
      "supervisingPersons": "", // 监理人员
      "headingPersons": "", // -heading 人员
      "buildingPersons": "", // 建筑人员
      "responsePersonList": "", // 响应人员列表
      "userId": "", // 用户 ID
      "operatorIds": "", // 操作员 ID 列表
      "addType": "", // 添加类型
      "planStatus": "", // 计划状态
      "riskPlanId": "", // 风险计划 ID
      "manageFileName": "" // 管理文件名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全风险源>)
