# 获取隐患排查数据列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/hazard/check/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID和时间范围查询隐患排查数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectIdList | 项目ID列表 | body | false | array | string |
| segmentIdList | 标段ID列表 | body | false | array | string |
| pageNum | 查询页码 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量大小 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHazardCheckVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HazardCheckVo |
| └─ id | 数据id | string | string |
| └─ createTime | 创建时间 | string | string |
| └─ checkerName | 检查人姓名 | string | string |
| └─ checker | 检查人ID | string | string |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ segmentId | 标段ID | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区ID | string | string |
| └─ gqName | 工区名称 | string | string |
| └─ siteId | 工点ID | string | string |
| └─ siteName | 工点名称 | string | string |
| └─ gridId | 关联网格ID | string | string |
| └─ gridName | 关联网格名称 | string | string |
| └─ checkTime | 检查时间 | string | string |
| └─ rectificationPlanDate | 整改时间 | string | string |
| └─ hazardCategoryId | 隐患分类ID | integer(int32) | integer(int32) |
| └─ hazardContent | 隐患内容 | string | string |
| └─ status | 状态 | integer(int32) | integer(int32) |
| └─ principalName | 责任人姓名 | string | string |
| └─ principal | 责任人ID | string | string |
| └─ riskLevel | 风险等级 | integer(int32) | integer(int32) |
| └─ hazardLevel | 隐患等级 | integer(int32) | integer(int32) |
| └─ hazardDes | 问题描述 | string | string |
| └─ hazardFile | 隐患文件路径 | string | string |
| └─ closeDate | 关闭日期 | string | string |
| └─ approveDate | 审批日期 | string | string |
| └─ rectificationDate | 整改日期 | string | string |
| └─ checkerPosition | 检查人岗位 | string | string |
| └─ checkerDept | 检查人部门 | string | string |
| └─ principalPosition | 责任人岗位 | string | string |
| └─ hazardCategoryValue | 隐患分类值 | string | string |
| └─ rectificationList | 整改列表 | object | object |
| └─ approveList | 审批列表 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 2026880336512417794, // 数据id
      "createTime": "2026-02-26 12:41:44", // 创建时间
      "checkerName": "赵李斌", // 检查人姓名
      "checker": 2019323166378487810, // 检查人ID
      "projectId": 1000000000000141605, // 项目ID
      "projectName": "新建长沙至赣州高速铁路江西段", // 项目名称
      "segmentId": 1000000000001435406, // 标段ID
      "segmentName": "中铁三局CGJXZQ-3标", // 标段名称
      "gqId": 1976994235744325632, // 工区ID
      "gqName": "三工区", // 工区名称
      "siteId": 1977362393676189696, // 工点ID
      "siteName": "东路隧道进口洞门（含明洞）", // 工点名称
      "gridId": 2026654878902517762, // 关联网格ID
      "gridName": "东路隧道进口", // 关联网格名称
      "checkTime": "2026-02-26", // 检查时间
      "rectificationPlanDate": "2026-03-01", // 整改时间
      "hazardCategoryId": 10000, // 隐患分类ID
      "hazardContent": "个别作业人员安全帽下颌带未系", // 隐患内容
      "status": 1, // 状态
      "principalName": "李春炎", // 责任人姓名
      "principal": 1992036329270370305, // 责任人ID
      "riskLevel": 1, // 风险等级
      "hazardLevel": 1, // 隐患等级
      "hazardDes": "14.对施工人员的安全教育、教育培训不彻底。", // 问题描述
      "hazardFile": "/oss/20260226tmp_89714fd4070441414a0d31272b17c0c9.jpg", // 隐患文件路径
      "closeDate": null, // 关闭日期
      "approveDate": null, // 审批日期
      "rectificationDate": null, // 整改日期
      "checkerPosition": "网格安全员", // 检查人岗位
      "checkerDept": null, // 检查人部门
      "principalPosition": "领工员", // 责任人岗位
      "hazardCategoryValue": "通用管理", // 隐患分类值
      "rectificationList": null, // 整改列表
      "approveList": null // 审批列表
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
