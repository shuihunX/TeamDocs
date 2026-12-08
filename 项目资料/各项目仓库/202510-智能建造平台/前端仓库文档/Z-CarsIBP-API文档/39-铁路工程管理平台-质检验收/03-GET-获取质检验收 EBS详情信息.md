# 获取质检验收 EBS详情信息

**接口地址**：`/znjz/ibp-service/api/quality/inspection/getEbsDetail`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据EBSId获取 EBS 信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| ebsId | 查询参数 | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultQualityInspectionEbsDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 质检验收 EBS 节点信息 | QualityInspectionEbsDetailVO | QualityInspectionEbsDetailVO |
| └─ ebsId | EBS ID | string | string |
| └─ name | 名称 | string | string |
| └─ position | 部位 | string | string |
| └─ code | 自编码 | string | string |
| └─ sort | 排序 | integer(int32) | integer(int32) |
| └─ isCreated | 是否已创建 | boolean | boolean |
| └─ unit | 工程量单位-米 | string | string |
| └─ quantity | 分解工程量 | number(double) | number(double) |
| └─ unitPrice | 单价 | number(double) | number(double) |
| └─ totalPrice | 合价 | number(double) | number(double) |
| └─ initialCompletion | 初始完成量 | number(double) | number(double) |
| └─ cumulativeCompletion | 累计完成量 | number(double) | number(double) |
| └─ cumulativeAccept | 累计验收量 | number(double) | number(double) |
| └─ acceptStatus | 验收状态（0未验收：累计验收量=0，1验收中： 累计验收量>0，2验收完成：状态为完工且已完 未验等于0） | integer(int32) | integer(int32) |
| └─ remarks | 备注 | string | string |
| └─ status | 项目状态 | string | string |
| └─ parentId | 父级 ID | string | string |
| └─ fullPath | 全路径 | string | string |
| └─ uid | 前端维护uid | string | string |
| └─ templateId | 模板 ID | string | string |
| └─ repeatType | 可重复节点类型 | string | string |
| └─ isLeaf | 是否叶子节点 0不是，1是 | boolean | boolean |
| └─ parentFullPath | 父级全路径 | string | string |
| └─ projectId | 项目ID | string | string |
| └─ bidSectionId | 标段ID | string | string |
| └─ siteId | 工点 ID | string | string |
| └─ isPublish | 是否发布：0未发布，1已发布 | boolean | boolean |
| └─ startTime | 开始时间 | string | string |
| └─ finishTime | 结束时间 | string | string |
| └─ acceptTotal | 验收总量 | number(double) | number(double) |
| └─ auditStartTime | 审核开始时间 | string | string |
| └─ auditEndTime | 审核结束时间 | string | string |
| └─ delFlag | 删除标志 | string | string |
| └─ createBy | 创建人 | string | string |
| └─ createTime | 创建时间 | string | string |
| └─ updateBy | 更新人 | string | string |
| └─ updateTime | 更新时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 质检验收 EBS 节点信息
    "ebsId": "", // EBS ID
    "name": "", // 名称
    "position": "", // 部位
    "code": "", // 自编码
    "sort": 0, // 排序
    "isCreated": false, // 是否已创建
    "unit": "", // 工程量单位-米
    "quantity": 0, // 分解工程量
    "unitPrice": 0, // 单价
    "totalPrice": 0, // 合价
    "initialCompletion": 0, // 初始完成量
    "cumulativeCompletion": 0, // 累计完成量
    "cumulativeAccept": 0, // 累计验收量
    "acceptStatus": 0, // 验收状态（0未验收：累计验收量=0，1验收中： 累计验收量>0，2验收完成：状态为完工且已完 未验等于0）
    "remarks": "", // 备注
    "status": "", // 项目状态
    "parentId": "", // 父级 ID
    "fullPath": "", // 全路径
    "uid": "", // 前端维护uid
    "templateId": "", // 模板 ID
    "repeatType": "", // 可重复节点类型
    "isLeaf": false, // 是否叶子节点 0不是，1是
    "parentFullPath": "", // 父级全路径
    "projectId": "", // 项目ID
    "bidSectionId": "", // 标段ID
    "siteId": "", // 工点 ID
    "isPublish": false, // 是否发布：0未发布，1已发布
    "startTime": "", // 开始时间
    "finishTime": "", // 结束时间
    "acceptTotal": 0, // 验收总量
    "auditStartTime": "", // 审核开始时间
    "auditEndTime": "", // 审核结束时间
    "delFlag": "", // 删除标志
    "createBy": "", // 创建人
    "createTime": "", // 创建时间
    "updateBy": "", // 更新人
    "updateTime": "" // 更新时间
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-质检验收>)
