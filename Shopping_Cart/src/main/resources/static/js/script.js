/*alert("Hello\nHow are you?");*/


$(function() {


	/*******************************************
	* User Registration Validation 
	********************************************/
	var $userRegister = $("#userRegister");

	$userRegister.validate({

		rules: {
			name: {
				required: true,
				lettersOnly: true
			},
			email: {
				required: true,
				space: true,
				email: true
			},
			mobileNumber: {
				required: true,
				space: true,
				numericOnly: true,
				minlength: 10,
				maxlength: 12
			},
			password: {
				required: true,
				space: true
			},
			confirmPassword: {
				required: true,
				space: true,
				equalTo: '#pass'
			},
			address: {
				required: true,
				all: true
			},
			city: {
				required: true,
				space: true,
				lettersOnly: true
			},
			state: {
				required: true,
				space: true,
				lettersOnly: true
			},
			pincode: {
				required: true,
				space: true,
				numericOnly: true
			},
			img: {
				required: true
			}
		},
		messages: {
			name: {
				required: 'Name is required',
				lettersOnly: 'Invalid name'
			},
			email: {
				required: 'Email address is required',
				space: 'Space is not allowed in Email',
				email: 'Invalid email'
			},
			mobileNumber: {
				required: 'Mobile number is required',
				space: 'Space not allowed in mobile number',
				numericOnly: 'Invalid mobile number',
				minlength: 'Minimum 10 digits required',
				maxlength: 'Maximum 12 digits required'
			},
			password: {
				required: 'Password is required',
				space: 'Space not allowed in Password'
			},
			confirmPassword: {
				required: 'Confirm password is required',
				space: 'Space not allowed in Confirm Password',
				equalTo: 'Password mismatch'
			},
			address: {
				required: 'Address is required',
				all: 'Invalid Address'
			},
			city: {
				required: 'City name is required',
				space: 'Space is not allowed in City',
				lettersOnly: 'Invalid city'
			},
			state: {
				required: 'State name is required',
				space: 'Space is not allowed in State',
				lettersOnly: 'Invalid state'
			},
			pincode: {
				required: 'Pincode is required',
				space: 'Space is not allowed in Pincode',
				numericOnly: 'Invalid pincode'
			},
			img: {
				required: 'Image is required'
			}
		}
	})





	/*******************************************
	* Reset Password Validation 
	********************************************/

	var $resetPassword = $("#resetPassword");

	$resetPassword.validate({
		rules: {
			password: {
				required: true,
				space: true
			},
			confirmPassword: {
				required: true,
				space: true,
				equalTo: '#pass'
			}
		},
		messages: {
			password: {
				required: 'Password is required',
				space: 'Space is not allowed in Password'
			},
			confirmPassword: {
				required: 'Confirm password is required',
				space: 'Space is not allowed in Confirm Password',
				equalTo: 'Password mismatch'
			}
		}
	})



	/*******************************************
	* User Order Validation 
	********************************************/

	var $userOrder = $("#userOrder");

	$userOrder.validate({
		rules: {
			firstName: {
				required: true,
				space: true,
				lettersOnly: true
			},
			lastName: {
				required: true,
				space: true,
				lettersOnly: true
			},
			email: {
				required: true,
				space: true,
				email: true
			},
			mobileNo: {
				required: true,
				space: true,
				numericOnly: true,
				minlength: 10,
				maxlength: 12
			},
			address: {
				required: true,
			},
			city: {
				required: true,
				space: true,
				lettersOnly: true
			},
			state: {
				required: true,
				space: true,
				lettersOnly: true
			},
			pincode: {
				required: true,
				space: true,
				numericOnly: true
			},
			paymentType: {
				required: true
			}
		},
		messages: {
			firstName: {
				required: 'First name is required',
				space: 'Space is not allowed in First name',
				lettersOnly: 'Invalid first name'
			},
			lastName: {
				required: 'Last name is required',
				space: 'Space is not allowed in Last name',
				lettersOnly: 'Invalid last name'
			},
			email: {
				required: 'Email is required',
				space: 'Space is not allowed in Email',
				email: 'Invalid email'
			},
			mobileNo: {
				required: 'Mobile number is required',
				space: 'Space is not allowed in Mobile number',
				numericOnly: 'Invalid mobile number',
				minlength: 'Minimum 10 digits required',
				maxlength: 'Maximum 12 digits required'
			},
			address: {
				required: 'Address is required',
			},
			city: {
				required: 'City is required',
				space: 'Space is not allowed in City',
				lettersOnly: 'Invalid city'
			},
			state: {
				required: 'State is required',
				space: 'Space is not allowed in State',
				lettersOnly: 'Invalid state'
			},
			pincode: {
				required: 'Pincode is required',
				space: 'Space is not allowed in Pincode',
				numericOnly: 'Invalid pincode'
			},
			paymentType: {
				required: 'Payment type is required'
			}
		}
	})



	/*******************************************
	* User Profile Validation 
	********************************************/

	var $userProfile = $("#userProfile");

	$userProfile.validate({
		rules: {
			name: {
				required: true,
				lettersOnly: true
			},
			mobileNumber: {
				required: true,
				space: true,
				numericOnly: true,
				minlength: 10,
				maxlength: 12
			},
			address: {
				required: true
			},
			city: {
				required: true,
				lettersOnly: true
			},
			state: {
				required: true,
				space: true,
				lettersOnly: true
			},
			pincode: {
				required: true,
				space: true,
				numericOnly: true
			},

		},
		messages: {
			name: {
				required: 'Full name is required',
				lettersOnly: 'Invalid full name'
			},
			mobileNumber: {
				required: 'Mobile number is required',
				space: 'Space is not allowed in Mobile number',
				numericOnly: 'Invalid mobile number',
				minlength: 'Minimum 10 digits required',
				maxlength: 'Maximum 12 digits required'
			},
			address: {
				required: 'Address is required'
			},
			city: {
				required: 'City is required',
				lettersOnly: 'Invalid city'
			},
			state: {
				required: 'State is required',
				space: 'Space is not allowed in State',
				lettersOnly: 'Invalid state'
			},
			pincode: {
				required: 'Pincode is required',
				space: 'Space is not allowed in Pincode',
				numericOnly: 'Invalid pincode'
			},
		}
	})


	/*******************************************
	* User Profile Validation : Password
	********************************************/

	var $userProfilePassword = $("#userProfilePassword");

	$userProfilePassword.validate({
		rules: {
			currentPassword: {
				required: true,
				space: true
			},
			newPassword: {
				required: true,
				space: true
			},
			confirmPassword: {
				required: true,
				space: true,
				equalTo: '#newPass'
			}
		},
		messages: {
			currentPassword: {
				required: 'Password is required',
				space: 'Space is not allowed in Password'
			}, 
			newPassword: {
				required: 'New Password is required',
				space: 'Space is not allowed in New Password'
			}, 
			confirmPassword: {
				required: 'Confrim Password is required',
				space: 'Space is not allowed in Confirm password',
				equalTo: 'Password mismatch'
			}
		}
	})


	
	
	
})



jQuery.validator.addMethod('lettersOnly', function(value, element) {
	return /^[^-\s][a-zA-Z_\s-]+$/.test(value);
})


jQuery.validator.addMethod('space', function(value, element) {
	return /^[^-\s]+$/.test(value);
})


jQuery.validator.addMethod('all', function(value, element) {
	return /^[^-\s][a-zA-Z0-9_,.\s-]+$/.test(value);
})


jQuery.validator.addMethod('numericOnly', function(value, element) {
	return /^[0-9]+$/.test(value);
}) 
