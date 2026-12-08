# 隧道三维激光扫描-根据工点Id获取点云测站数据列表接口

**接口地址**：`/znjz/ibp-service/api/laser/pcas3dtiles`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道三维激光扫描-根据工点Id获取点云测站数据列表接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 工点的id | body | false | string | string |
| dataType | laser的数据类型：1、设计方量 2、实际方量 3、平整度 4、设计厚度 5、实际厚度 6、净空分析 7、灰度 8、全息变形监测（沉降、收敛） 9、钢筋检测（保护层厚度、间距（三个方向的间距，x方向，y方向与z方向）） | body | false | integer(int32) | integer(int32) |
| sectionType | 区间类型(断面类型)：开挖/初支/二衬 对应 1/2/3 | body | false | integer(int32) | integer(int32) |
| startPrefix | 开始里程前缀 | body | true | string | string |
| startMileage | 开始里程 | body | true | number(double) | number(double) |
| startAfterLongChain | 如果开始里程在断链处是否在长链外：1 长链前 2 长链后 | body | false | integer(int32) | integer(int32) |
| endPrefix | 截止里程的里程前缀 | body | true | string | string |
| endMileage | 截止里程 | body | true | number(double) | number(double) |
| endAfterLongChain | 如果截止里程在断链处是否在长链外：1 长链前 2 长链后 | body | false | integer(int32) | integer(int32) |
| startDate | 开始时间 | body | false | string(date) | string(date) |
| endDate | 截止时间 | body | false | string(date) | string(date) |
| page | 分页信息 | body | false | Page | Page |
| └─ pageNum | 当前页 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页显示条数 |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageLaserDataModelVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | PageLaserDataModelVO | PageLaserDataModelVO |
| └─ pageNum | 当前页码 | integer(int32) | integer(int32) |
| └─ pageSize | 每页记录数 | integer(int32) | integer(int32) |
| └─ pageCount | 总页数 | integer(int32) | integer(int32) |
| └─ recordCount | 总记录数 | integer(int64) | integer(int64) |
| └─ dataList | 数据列表 | array | LaserDataModelVO |
| │ └─ lineId | 线路id | string | string |
| │ └─ chapterId | 标段id | string | string |
| │ └─ tunnelId | 隧道id | string | string |
| │ └─ siteId | 工点id | string | string |
| │ └─ id | 主键id | string | string |
| │ └─ fileId | 文件id | string | string |
| │ └─ startPrefix | 开始里程前缀 | string | string |
| │ └─ startMileage | 开始里程 | number(double) | number(double) |
| │ └─ endPrefix | 截止里程前缀 | string | string |
| │ └─ endMileage | 截止里程 | number(double) | number(double) |
| │ └─ dataType | laser的数据类型 | integer(int32) | integer(int32) |
| │ └─ sectionType | 断面类型( 1、开挖 2、初支 3、二衬) | integer(int32) | integer(int32) |
| │ └─ precisionValue | 点云精度 | string | string |
| │ └─ scanTime | 扫描时间 | string(date-time) | string(date-time) |
| │ └─ preScanTime | 上一次扫描时间 | string(date-time) | string(date-time) |
| │ └─ globalOffsetMileage | 里程偏移量 | number(double) | number(double) |
| │ └─ inputPath | las文件的路径（输入路径） | string | string |
| │ └─ outPath | las文件的切片后路径（输出路径） | string | string |
| │ └─ dealStatus | 处理状态(-2 待处理, 0 处理中，1 处理完成，-1处理失败) | integer(int32) | integer(int32) |
| │ └─ dealMsg | 处理状态描述 | string | string |
| │ └─ constructHeight | 开挖高度 | number(double) | number(double) |
| │ └─ linearAvgOverValue | 该站数据的线性平均超挖值 | number(double) | number(double) |
| │ └─ maxOverValue | 该站数据的最大超挖值 | number(double) | number(double) |
| │ └─ linearAvgLessValue | 该站数据的线性平均欠挖 | number(double) | number(double) |
| │ └─ maxLessValue | 该站数据的最大欠挖 | number(double) | number(double) |
| │ └─ standardDeviationValue | 该站数据的标准差 | number(double) | number(double) |
| │ └─ overConstructVolume | 该站超挖体积 (方量) | number(double) | number(double) |
| │ └─ lessConstructVolume | 该站欠挖体积 (方量) | number(double) | number(double) |
| │ └─ cycLength | 循环进尺 | number(double) | number(double) |
| │ └─ scanUserName | 施工单位 扫描人员 | string | string |
| │ └─ scanCompanyName | 施工单位 扫描企业 | string | string |
| │ └─ supervisorUserName | 监理单位 监理人员 | string | string |
| │ └─ supervisorCompanyName | 监理单位 监理单位 | string | string |
| │ └─ supervisionAuditTime | 监理审核时间 | string(date-time) | string(date-time) |
| │ └─ supervisionAuditStatus | 监理审核状态 | string | string |
| │ └─ scannerManufacturer | 扫描仪厂商 | string | string |
| │ └─ scannerModel | 扫描仪型号 | string | string |
| │ └─ originalFileExt | 原始点云文件的扩展名 | string | string |
| │ └─ originalFileMd5 | 原始点云文件的Md5 | string | string |
| │ └─ wallRockType | 围岩级别,无需上传 | string | string |
| │ └─ constructType | 开挖工法,无需上传 | string | string |
| │ └─ lineName | 线路名称 | string | string |
| │ └─ departmentName | 省级公司 | string | string |
| │ └─ xmbName | 现场项目部 | string | string |
| │ └─ chapterName | 标段/章节名称 | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| │ └─ siteName | 站点/工点名称 | string | string |
| │ └─ galleryTypeName | 硐室类型 正洞、辅助坑道 | string | string |
| │ └─ chapterBindCompanyName | 章绑定的公司名称 | string | string |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ modifyTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ deleted | 删除标志 0:未删除 1:已删除 | integer(int32) | integer(int32) |
| │ └─ avgDeformation | 平均变形量 | number(double) | number(double) |
| │ └─ avgThickness | 平均厚度 | number(double) | number(double) |
| │ └─ designThickness | 设计厚度 | number(double) | number(double) |
| │ └─ blh | BLH坐标 | string | string |
| │ └─ blh2 | BLH坐标2 | string | string |
| │ └─ firstPointStr | 第一点坐标字符串 | string | string |
| │ └─ secondPointStr | 第二点坐标字符串 | string | string |
| │ └─ mileComputeType | 里程计算类型 | integer(int32) | integer(int32) |
| │ └─ notTransform | 是否转换 | boolean | boolean |
| │ └─ oldCycLength | 旧循环进尺 | number(double) | number(double) |
| │ └─ operatorCompanyId | 操作公司ID | string | string |
| │ └─ operatorUserId | 操作用户ID | string | string |
| │ └─ sdkCode | SDK编码 | string | string |
| │ └─ lostPercent | 丢失百分比 | string | string |
| │ └─ sectionWideningValue | 断面加宽值 | string | string |
| │ └─ deformationAllowance | 变形允许值 | string | string |
| │ └─ excavationType | 开挖类型 | string | string |
| │ └─ coincide | 是否重合 | boolean | boolean |
| │ └─ coincideFront | 是否前端重合 | boolean | boolean |
| │ └─ coincideLength | 重合长度 | number(double) | number(double) |
| │ └─ distanceToOpening | 距洞口距离 | number(double) | number(double) |
| │ └─ constructIndex | 施工指标 | integer(int32) | integer(int32) |
| │ └─ constructIndexName | 施工指标名称 | string | string |
| │ └─ constructMethodId | 施工方法ID | string | string |
| │ └─ cover | 是否覆盖 | boolean | boolean |
| │ └─ examine | 是否检查 | boolean | boolean |
| │ └─ fileHasUpload | 文件是否已上传 | boolean | boolean |
| │ └─ globalOffsetXYZ | 全局XYZ偏移 | string | string |
| │ └─ hasDealException | 是否有处理异常 | boolean | boolean |
| │ └─ isCover | 是否覆盖 | boolean | boolean |
| │ └─ isExamine | 是否检查 | boolean | boolean |
| │ └─ isException | 是否有异常 | boolean | boolean |
| │ └─ isSameNotShow | 是否相同不显示 | boolean | boolean |
| │ └─ laserDealCzForKw | 激光处理参数 | string | string |
| │ └─ sameNotShow | 相同不显示 | boolean | boolean |
| │ └─ tilesVersion | 瓦片版本 | string | string |
| │ └─ exceptionMsg | 异常信息 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页记录数
    "pageCount": 0, // 总页数
    "recordCount": 0, // 总记录数
    "dataList": [ // 数据列表
      {
        "lineId": "", // 线路id
        "chapterId": "", // 标段id
        "tunnelId": "", // 隧道id
        "siteId": "", // 工点id
        "id": "", // 主键id
        "fileId": "", // 文件id
        "startPrefix": "", // 开始里程前缀
        "startMileage": 0, // 开始里程
        "endPrefix": "", // 截止里程前缀
        "endMileage": 0, // 截止里程
        "dataType": 0, // laser的数据类型
        "sectionType": 0, // 断面类型( 1、开挖 2、初支 3、二衬)
        "precisionValue": "", // 点云精度
        "scanTime": "", // 扫描时间
        "preScanTime": "", // 上一次扫描时间
        "globalOffsetMileage": 0, // 里程偏移量
        "inputPath": "", // las文件的路径（输入路径）
        "outPath": "", // las文件的切片后路径（输出路径）
        "dealStatus": 0, // 处理状态(-2 待处理, 0 处理中，1 处理完成，-1处理失败)
        "dealMsg": "", // 处理状态描述
        "constructHeight": 0, // 开挖高度
        "linearAvgOverValue": 0, // 该站数据的线性平均超挖值
        "maxOverValue": 0, // 该站数据的最大超挖值
        "linearAvgLessValue": 0, // 该站数据的线性平均欠挖
        "maxLessValue": 0, // 该站数据的最大欠挖
        "standardDeviationValue": 0, // 该站数据的标准差
        "overConstructVolume": 0, // 该站超挖体积 (方量)
        "lessConstructVolume": 0, // 该站欠挖体积 (方量)
        "cycLength": 0, // 循环进尺
        "scanUserName": "", // 施工单位 扫描人员
        "scanCompanyName": "", // 施工单位 扫描企业
        "supervisorUserName": "", // 监理单位 监理人员
        "supervisorCompanyName": "", // 监理单位 监理单位
        "supervisionAuditTime": "", // 监理审核时间
        "supervisionAuditStatus": "", // 监理审核状态
        "scannerManufacturer": "", // 扫描仪厂商
        "scannerModel": "", // 扫描仪型号
        "originalFileExt": "", // 原始点云文件的扩展名
        "originalFileMd5": "", // 原始点云文件的Md5
        "wallRockType": "", // 围岩级别,无需上传
        "constructType": "", // 开挖工法,无需上传
        "lineName": "", // 线路名称
        "departmentName": "", // 省级公司
        "xmbName": "", // 现场项目部
        "chapterName": "", // 标段/章节名称
        "tunnelName": "", // 隧道名称
        "siteName": "", // 站点/工点名称
        "galleryTypeName": "", // 硐室类型 正洞、辅助坑道
        "chapterBindCompanyName": "", // 章绑定的公司名称
        "createTime": "", // 创建时间
        "modifyTime": "", // 修改时间
        "deleted": 0, // 删除标志 0:未删除 1:已删除
        "avgDeformation": 0, // 平均变形量
        "avgThickness": 0, // 平均厚度
        "designThickness": 0, // 设计厚度
        "blh": "", // BLH坐标
        "blh2": "", // BLH坐标2
        "firstPointStr": "", // 第一点坐标字符串
        "secondPointStr": "", // 第二点坐标字符串
        "mileComputeType": 0, // 里程计算类型
        "notTransform": false, // 是否转换
        "oldCycLength": 0, // 旧循环进尺
        "operatorCompanyId": "", // 操作公司ID
        "operatorUserId": "", // 操作用户ID
        "sdkCode": "", // SDK编码
        "lostPercent": "", // 丢失百分比
        "sectionWideningValue": "", // 断面加宽值
        "deformationAllowance": "", // 变形允许值
        "excavationType": "", // 开挖类型
        "coincide": false, // 是否重合
        "coincideFront": false, // 是否前端重合
        "coincideLength": 0, // 重合长度
        "distanceToOpening": 0, // 距洞口距离
        "constructIndex": 0, // 施工指标
        "constructIndexName": "", // 施工指标名称
        "constructMethodId": "", // 施工方法ID
        "cover": false, // 是否覆盖
        "examine": false, // 是否检查
        "fileHasUpload": false, // 文件是否已上传
        "globalOffsetXYZ": "", // 全局XYZ偏移
        "hasDealException": false, // 是否有处理异常
        "isCover": false, // 是否覆盖
        "isExamine": false, // 是否检查
        "isException": false, // 是否有异常
        "isSameNotShow": false, // 是否相同不显示
        "laserDealCzForKw": "", // 激光处理参数
        "sameNotShow": false, // 相同不显示
        "tilesVersion": "", // 瓦片版本
        "exceptionMsg": "" // 异常信息
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道三维激光扫描>)
