const ChangePasswordTab = () => {
  return (
    <div className="tab-pane fade" id="pills-changePassword" role="tabpanel" aria-labelledby="pills-changePassword-tab" tabIndex={0}>
      <form action="#" autoComplete="off">
        <div className="row gy-4">
          <div className="col-12">
            <label htmlFor="current-password" className="form-label mb-2 font-18 font-heading fw-600">Current Password</label>
            <div className="position-relative">
              <input type="password" className="common-input common-input--withIcon common-input--withLeftIcon" id="current-password" placeholder="************" />
              <span className="input-icon input-icon--left"><img src="/assets/images/icons/key-icon.svg" alt="" /></span>
              <span className="input-icon password-show-hide fas fa-eye la-eye-slash toggle-password-two" id="#current-password"></span>
            </div>
          </div>
          <div className="col-sm-6 col-xs-6">
            <label htmlFor="new-password" className="form-label mb-2 font-18 font-heading fw-600">New Password</label>
            <div className="position-relative">
              <input type="password" className="common-input common-input--withIcon common-input--withLeftIcon" id="new-password" placeholder="************" />
              <span className="input-icon input-icon--left"><img src="/assets/images/icons/lock-two.svg" alt="" /></span>
              <span className="input-icon password-show-hide fas fa-eye la-eye-slash toggle-password-two" id="#new-password"></span>
            </div>
          </div>
          <div className="col-sm-6 col-xs-6">
            <label htmlFor="confirm-password" className="form-label mb-2 font-18 font-heading fw-600">Current Password</label>
            <div className="position-relative">
              <input type="password" className="common-input common-input--withIcon common-input--withLeftIcon" id="confirm-password" placeholder="************" />
              <span className="input-icon input-icon--left"><img src="/assets/images/icons/lock-two.svg" alt="" /></span>
              <span className="input-icon password-show-hide fas fa-eye la-eye-slash toggle-password-two" id="#confirm-password"></span>
            </div>
          </div>
          <div className="col-sm-12 text-end">
            <button className="btn btn-main btn-lg pill mt-4"> Update Password</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordTab;