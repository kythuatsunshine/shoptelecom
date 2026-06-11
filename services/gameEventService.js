/**
 * Game Event API Service
 * Tất cả API calls cho vòng quay may mắn
 * Dùng axios instance đã config baseURL = /_api_event (qua nginx proxy)
 * Endpoint backend prefix: /api/v1/game/
 */

const API_PREFIX = "api/v1/game";

export class GameEventService {
  constructor(axios) {
    this.axios = axios;
  }

  /**
   * Lấy thông tin chi tiết event
   * GET /api/v1/game/event/detail?id_event=:idEvent
   */
  async getEventDetail(idEvent) {
    const response = await this.axios.get(`${API_PREFIX}/event/detail`, {
      params: { id_event: idEvent },
    });
    return response.data;
  }

  /**
   * Lấy kịch bản của event
   * GET /api/v1/game/event/get-script?id_event=:idEvent
   */
  async getEventScript(idEvent) {
    const response = await this.axios.get(`${API_PREFIX}/event/get-script`, {
      params: { id_event: idEvent },
    });
    return response.data;
  }

  /**
   * Lấy translation cho màn Select Language
   * GET /api/v1/game/event/get-translation?id_event=:idEvent
   */
  async getTranslation(idEvent) {
    const response = await this.axios.get(
      `${API_PREFIX}/event/get-translation`,
      {
        params: { id_event: idEvent },
      }
    );
    return response.data;
  }

  /**
   * Lấy rule (thể lệ)
   * GET /api/v1/game/event/get-rule?id_event=:idEvent
   */
  async getRule(idEvent) {
    const response = await this.axios.get(`${API_PREFIX}/event/get-rule`, {
      params: { id_event: idEvent },
    });
    return response.data;
  }

  /**
   * Lấy form application (User Information)
   * GET /api/v1/game/event/get-application?id_event=:idEvent
   */
  async getApplication(idEvent) {
    const response = await this.axios.get(
      `${API_PREFIX}/event/get-application`,
      {
        params: { id_event: idEvent },
      }
    );
    return response.data;
  }

  /**
   * Đăng ký user (màn User Information)
   * POST /api/v1/game/user/register
   */
  async registerUser(data) {
    const response = await this.axios.post(
      `${API_PREFIX}/user/register`,
      data
    );
    return response.data;
  }

  /**
   * Lấy background cho Wheel
   * GET /api/v1/game/event/get-background?id_event=:idEvent
   */
  async getBackground(idEvent) {
    const response = await this.axios.get(
      `${API_PREFIX}/event/get-background`,
      {
        params: { id_event: idEvent },
      }
    );
    return response.data;
  }

  /**
   * Play game (quay vòng quay)
   * GET /api/v1/game/user/play?token=:token
   */
  async playGame(token) {
    const response = await this.axios.get(`${API_PREFIX}/user/play`, {
      params: { token },
    });
    return response.data;
  }

  /**
   * Lấy receive code (chỉ kịch bản 1)
   * GET /api/v1/game/event/get-receive-code?id_event=:idEvent
   */
  async getReceiveCode(idEvent) {
    const response = await this.axios.get(
      `${API_PREFIX}/event/get-receive-code`,
      {
        params: { id_event: idEvent },
      }
    );
    return response.data;
  }

  /**
   * Lấy survey (Finish screen)
   * GET /api/v1/game/event/get-survey?id_event=:idEvent
   */
  async getSurvey(idEvent) {
    const response = await this.axios.get(`${API_PREFIX}/event/get-survey`, {
      params: { id_event: idEvent },
    });
    return response.data;
  }

  /**
   * Lấy award
   * GET /api/v1/game/event/get-award?id_event=:idEvent
   */
  async getAward(idEvent) {
    const response = await this.axios.get(`${API_PREFIX}/event/get-award`, {
      params: { id_event: idEvent },
    });
    return response.data;
  }
}
