import request from '@/utils/request'
/**
创建预约*/
export function createReservationApi(data) {
  return request({
    method: 'post',
    url: '/api/reservation',
    data
  })
}

/**
 *查询预约记录*/
export function getReservationPageList(params) {
  return request({
    url: '/api/reservation/list',
    method: 'get',
    params
  })
}
/**
 *取消预约记录*/
export function cancelReservationApi(id) {
  return request({
    method: 'put',
    url: `/api/reservation/${id}/cancel`
  })
}
/**
 *审核预约记录*/
export function auditReservationApi(id, status) {
  return request({
    method: 'put',
    url: `/api/reservation/${id}/audit`,
    data: { status }
  })
}
